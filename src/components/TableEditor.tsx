import type { JSX } from "@solidjs/web";
import { createMemo, createSignal, For, onCleanup, Show, untrack, type Accessor } from "solid-js";

import FieldGroup from "../group";
import { useLocale } from "../locale";
import { createInlineForm, createReorder, steps } from "../rows";
import { bareFields, tableClass } from "../styles";
import type { Class } from "../types";
import Checkbox from "./Checkbox";
import { type FieldProps } from "./Field";
import { useTableFrame } from "./InFrame";
import ScrollArea from "./ScrollArea";
import { keyOf as columnKey, nextSort, SortButton, type Sort } from "./Table";

// what a row's selection is kept by
type Key = string | number;

// a column, as a Table's: its heading, and each row's field in it
type EditorColumn<T> = {
  /** Over it, for sighted users; screen readers read each field's own label. */
  label: string;
  /** What a Sort names it by, if not its label. */
  key?: string;
  /**
   * A row's field, given a hidden label that says which row, e.g. "Price of item 2". Its index is
   * in `rows`, however they're sorted.
   */
  cell: (row: Accessor<T>, set: (row: T) => void, index: number) => JSX.Element;
  /** For what isn't a field, e.g. a name or a Badge: in line with the fields' text. */
  static?: boolean;
  /** As a grid track, e.g. `"5rem"`, as each row is its own grid; without one, it shares what's left. */
  width?: string;
  /** Makes its heading sort the rows shown by it, not the array; `true` when `setSort` sorts them instead. */
  sort?: ((a: T, b: T) => number) | true;
};

const fieldsOf = (row: Element | null | undefined) => [
    ...(row?.querySelectorAll<HTMLInputElement>(
      "input:not([data-own] *), textarea, [role=combobox]",
    ) ?? []),
  ],
  // where an index goes as a row moves from one place to another
  shift = (from: number, to: number) => (at: number) => {
    if (at === from) return to;
    if (from < to && at > from && at <= to) return at - 1;
    if (from > to && at >= to && at < from) return at + 1;
    return at;
  };

// rows of the same fields, edited in place as a table, e.g. an invoice's items or a list of
// variables; a group, named by its label. Rows are added, removed and checked by the app, with
// its actions, its rows' or its form as the last row
export default function TableEditor<T>(
  props: FieldProps & {
    /** Each row's values. */
    rows: T[];
    /** Called with every row as one's typed into or moved. */
    setRows: (rows: T[]) => void;
    /**
     * As a Table's: each with a `label` over it, for sighted users, and its `cell`, `(row:
     * Accessor<T>, set: (row: T) => void, index: number) => JSX.Element`, a row's field, given its
     * index in `rows`, however they're sorted, with a hidden label that says which row, e.g. "Price of item 2". A `width`, as a grid track, e.g.
     * "5rem" or "minmax(0, 2fr)", but not one sized by its fields, e.g. "auto", as each row is laid
     * out on its own; or it shares what's left. A `key` names it in a `Sort` in place of its label.
     * One given `sort(a, b)` has a heading that sorts the rows shown, not the array: ascending,
     * descending, then back to their own order, in which alone they can be moved; `sort: true`
     * makes it a button for `setSort` to sort by.
     */
    columns: EditorColumn<T>[];
    /**
     * What tells a row apart, e.g. its id, so its selection stays with it when `rows` change from
     * elsewhere, e.g. filtered, reloaded or sorted. Without it, it's kept by index, which suits
     * rows that only this changes.
     */
    key?: (row: T) => string;
    /**
     * Rows can be moved: dragged by the handle at the start of each; or with its arrow keys, or alt
     * and the arrow keys from any of their fields.
     */
    reorder?: boolean;
    /**
     * Buttons at the end of each row, e.g. to remove it, shown as it's hovered or focused, as in a
     * Table, and always on touch.
     */
    rowActions?: (row: Accessor<T>, index: number) => JSX.Element;
    /** Whether a row has changes to save, by its index in `rows`: its `rowActions` stay shown. */
    edited?: (row: T, index: number) => boolean;
    /**
     * Rows can be selected with checkboxes, and these act on them: shown in the header, with how
     * many, in place of the headings. `selected` are indices in `rows`.
     */
    bulk?: (selected: number[], clear: () => void) => JSX.Element;
    /**
     * As a Table's: `{ by, dir }`, the column's key or label, and 1 or -1. Given, the rows come
     * sorted, e.g. by a server, and are shown in their order; moving one clears it.
     */
    sort?: Sort;
    /** Called with the sort a heading's pressed for, or undefined once a row's moved. */
    setSort?: (sort: Sort | undefined) => void;
    /** Small Buttons at the end of its header, in the actions column, e.g. to add a row. */
    actions?: JSX.Element;
    /**
     * The last row, a form of its own, e.g. to add a row: a field for each column. Its fields don't
     * submit the form it's in, or stop it.
     */
    form?: JSX.Element;
    /** The form's buttons, in the actions column, e.g. a `type="submit"` Button. */
    formActions?: JSX.Element;
    /**
     * Called as `form` is submitted, with Enter in a field or a `type="submit"` Button, once its
     * fields' checks pass.
     */
    submit?: () => void;
    /** Every field in it, and its buttons. */
    disabled?: boolean;
    /** On its wrapper. */
    class?: Class;
  },
) {
  const words = useLocale();
  // by the row's key, or index in rows, if selected
  const [chosen, setChosen] = createSignal<Key[]>([]),
    [ownSort, setOwnSort] = createSignal<Sort>(),
    sort = () => (props.setSort ? props.sort : ownSort()),
    setSort = (next: Sort | undefined) => (props.setSort ?? setOwnSort)(next),
    // as many as are before the fields: the handle and the checkbox
    lead = () => (props.reorder ? 1 : 0) + (props.bulk ? 1 : 0),
    // the same for every row, which is its own grid, so a change to one lays out only it: none
    // sized by what's in it, but the actions, as wide as the widest row's
    tracks = () =>
      `${props.reorder ? "calc(var(--spacing) * 8) " : ""}${props.bulk ? "calc(var(--fl-inset) + var(--spacing) * 4.5) " : ""}${props.columns.map((column) => column.width ?? "minmax(0, 1fr)").join(" ")} var(--fl-actions, auto)`,
    // the rows' indices, in the order shown; re-sorted as rows are added or removed, not as
    // they're typed into, so a row isn't moved out from under what's typed
    order = createMemo(() => {
      // given setSort, the rows come sorted
      const by = props.setSort ? undefined : sort();
      void props.rows.length;
      return untrack(() => {
        const indices = props.rows.map((_, at) => at),
          compare = by && props.columns.find((column) => columnKey(column) === by.by)?.sort;
        return by && typeof compare === "function"
          ? indices.sort((a, b) => by.dir * compare(props.rows[a], props.rows[b]))
          : indices;
      });
    }),
    // moved by hand only in their own order: unsorted, or sorted by the app, in rows itself
    movable = () => props.reorder && (!sort() || !!props.setSort),
    keyOf = (at: number): Key => (props.key ? props.key(props.rows[at]) : at),
    // looked up once a row, rather than searched, so selecting stays quick with many rows
    chosenKeys = createMemo(() => new Set(chosen())),
    isChosen = (at: number) => chosenKeys().has(keyOf(at)),
    // as indices; those since gone, e.g. removed elsewhere, drop out
    selected = createMemo(() => props.rows.map((_, at) => at).filter(isChosen)),
    clear = () => setChosen([]),
    set = (at: number, row: T) => props.setRows(props.rows.map((one, i) => (i === at ? row : one)));
  let $table: HTMLDivElement | undefined, $rows: HTMLUListElement | undefined;

  // the widest row's actions, measured as they're drawn, are the actions column's width
  const widths = new Map<Element, number>(),
    measured = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const width = entry.borderBoxSize[0]?.inlineSize;
        // a removed row's are reported as nothing
        if (entry.target.isConnected && width) widths.set(entry.target, width);
        else {
          measured.unobserve(entry.target);
          widths.delete(entry.target);
        }
      }
      // only as it changes, as each change lays out every row
      const widest = `${Math.max(0, ...widths.values())}px`;
      if ($table && $table.style.getPropertyValue("--fl-actions") !== widest)
        $table.style.setProperty("--fl-actions", widest);
    }),
    measure = ($el: Element) => measured.observe($el);
  onCleanup(() => measured.disconnect());

  // a selection kept by index follows its row; by key, it already does
  const reorder = createReorder({
      count: () => props.rows.length,
      items: () => [...($rows?.children ?? [])],
      move: (from, to) => {
        const rows = [...props.rows];
        rows.splice(to, 0, ...rows.splice(from, 1));
        props.setRows(rows);
        // moved by hand, they're no longer in the sort's order
        if (sort()) props.setSort?.(undefined);
        if (!props.key) setChosen((all) => all.map((key) => shift(from, to)(key as number)));
      },
    }),
    inline = createInlineForm(() => props.submit),
    row = [
      "relative items-start gap-x-1 py-1.5",
      "grid grid-cols-(--fl-tracks)",
      // a Switch or Checkbox as a field: centred on the fields' line, under its heading
      "[&>label]:h-10 [&>label]:items-center [&>label]:pl-(--fl-inset)",
      bareFields.row,
    ],
    // as wide as its buttons, which the column is measured to fit, at its end
    actionsClass = "justify-self-end w-max flex items-center gap-0.5 h-10 pr-(--fl-inset)";

  const frame = useTableFrame();
  return (
    <FieldGroup
      label={props.label}
      hideLabel={props.hideLabel}
      optional={props.optional}
      hint={props.hint}
      error={props.error}
      disabled={props.disabled}
      class={props.class}
    >
      {/* too narrow for its columns, it scrolls sideways rather than squashing them */}
      <ScrollArea
        orientation="horizontal"
        class={frame.bleed}
        viewport="@container"
        // as wide as it is, rather than its fields' widest, scrolling only below its least width
        content="w-auto!"
      >
        <div {...reorder.area} class={[frame.surface, "min-w-xl text-sm"]}>
          <div
            ref={(el) => ($table = el)}
            style={{ "--fl-tracks": tracks() }}
            class={[
              tableClass.rows,
              // the rows at its corners are rounded as it is, as it doesn't clip them
              "*:last:rounded-b-(--fl-inner)",
              !frame.framed
                && "*:first:rounded-t-(--fl-inner) [&>ul:first-child>li:first-child]:rounded-t-(--fl-inner)",
              // fields are bare, so typed text lines up with the headings; the row draws the rest
              bareFields.fields,
            ]}
          >
            <Show when={props.columns.length}>
              {/* padded as a Table's headings are */}
              <div
                class={[
                  "grid grid-cols-(--fl-tracks) items-center gap-x-1",
                  tableClass.row,
                  tableClass.header,
                  tableClass.heading,
                ]}
              >
                <Show when={props.reorder}>
                  <span />
                </Show>
                <Show when={props.bulk}>
                  {/* hidden without rows, but kept, so the headings stay over their columns */}
                  <span
                    class={["flex items-center pl-(--fl-inset)", !props.rows.length && "invisible"]}
                  >
                    <Checkbox
                      label={words.selectAllRows}
                      hideLabel
                      checked={selected().length === props.rows.length}
                      mixed={selected().length > 0 && selected().length < props.rows.length}
                      setChecked={(on) => setChosen(on ? props.rows.map((_, at) => keyOf(at)) : [])}
                    />
                  </span>
                </Show>
                <Show
                  when={props.bulk && selected().length}
                  fallback={
                    <For each={props.columns} keyed={false}>
                      {(heading) => (
                        <Show
                          when={heading().sort}
                          fallback={
                            <span aria-hidden="true" class={tableClass.inset}>
                              <span data-bone="text">{heading().label}</span>
                            </span>
                          }
                        >
                          <SortButton
                            label={heading().label}
                            dir={sort()?.by === columnKey(heading()) ? sort()?.dir : undefined}
                            onClick={() => setSort(nextSort(sort(), columnKey(heading())))}
                            class={tableClass.inset}
                          />
                        </Show>
                      )}
                    </For>
                  }
                >
                  {/* stuck past the checkbox column: its inset, the 18px box and the gap */}
                  <div
                    style={{ "grid-column": `${lead() + 1} / -2` }}
                    class={[
                      "sticky left-[calc(var(--fl-inset)+(--spacing(5.5)))] w-0 min-w-[min(100%,100cqw-var(--fl-inset)-(--spacing(5.5)))]",
                      "flex flex-wrap items-center gap-2 px-(--fl-inset) font-normal",
                    ]}
                  >
                    <span aria-live="polite">{words.selected(selected().length)}</span>
                    <div class="ml-auto flex flex-wrap items-center gap-2">
                      {props.bulk?.(selected(), clear)}
                    </div>
                  </div>
                </Show>
                {/* in the actions column, measured with the rows' */}
                {/* its own text, not the headings' */}
                <span
                  ref={measure}
                  style={{ "grid-column": "-2" }}
                  class={[actionsClass, "text-sm font-normal text-fl-fg"]}
                >
                  {props.actions}
                </span>
              </div>
            </Show>
            <Show when={props.rows.length}>
              <ul ref={(el) => ($rows = el)} role="list" class={tableClass.rows}>
                {/* by position, so a row being typed in is kept as its values change */}
                <For each={order()} keyed={false}>
                  {(at, shown) => {
                    // memos, so a change to another row, which makes rows anew, doesn't redraw
                    // this one's fields
                    const value = createMemo(() => props.rows[at()]),
                      // and so its classes are redrawn only as these flip, not as each drag step
                      // or selection changes every row
                      marks = createMemo(() => reorder.marks(shown)),
                      ticked = createMemo(() => !!props.bulk && isChosen(at())),
                      edited = createMemo(() => !!props.edited?.(value(), at()));
                    return (
                      <li
                        {...reorder.row(at)}
                        class={[
                          "group",
                          row,
                          // off screen, not laid out, so the first draw and each change are quick
                          "[content-visibility:auto] [contain-intrinsic-size:auto_--spacing(13)]",
                          ticked() ? "bg-fl-selected" : tableClass.hover,
                          marks(),
                        ]}
                        onKeyDown={(event) => {
                          const field = fieldsOf(event.currentTarget).indexOf(
                              event.target as HTMLInputElement,
                            ),
                            by = steps[event.key];
                          if (field === -1 || !movable() || !event.altKey || !by) return;
                          event.preventDefault();
                          reorder.step(at(), at() + by, ($row) => fieldsOf($row)[field]);
                        }}
                      >
                        <Show when={props.reorder}>
                          <reorder.Handle
                            at={at}
                            label={words.moveRow(shown + 1)}
                            disabled={!movable()}
                            class="ml-2"
                          />
                        </Show>
                        <Show when={props.bulk}>
                          <span data-own class="flex items-center h-10 pl-(--fl-inset)">
                            <Checkbox
                              label={words.selectRow(shown + 1)}
                              hideLabel
                              checked={ticked()}
                              setChecked={(on) =>
                                setChosen((all) =>
                                  on
                                    ? [...all, keyOf(at())]
                                    : all.filter((one) => one !== keyOf(at())),
                                )
                              }
                            />
                          </span>
                        </Show>
                        <For each={props.columns} keyed={false}>
                          {(column) => {
                            const cell = () =>
                              column().cell(value, (next) => set(at(), next), at());
                            return (
                              <Show when={column().static} fallback={<>{cell()}</>}>
                                <span class="flex items-center h-10 min-w-0 px-(--fl-inset)">
                                  {cell()}
                                </span>
                              </Show>
                            );
                          }}
                        </For>
                        {/* shown on hover or focus, as in a table, and always on touch or edited */}
                        <span
                          ref={measure}
                          data-own
                          class={[
                            actionsClass,
                            !edited()
                              && "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 pointer-coarse:opacity-100",
                          ]}
                        >
                          {props.rowActions?.(value, at())}
                        </span>
                      </li>
                    );
                  }}
                </For>
              </ul>
            </Show>
            <Show when={props.form}>
              <div ref={inline.tie} class={row}>
                {inline.form}
                <Show when={props.reorder}>
                  <span data-own />
                </Show>
                <Show when={props.bulk}>
                  <span data-own />
                </Show>
                {inline.fields(() => props.form)}
                <span ref={measure} data-own style={{ "grid-column": "-2" }} class={actionsClass}>
                  {props.formActions}
                </span>
              </div>
            </Show>
          </div>
        </div>
      </ScrollArea>
    </FieldGroup>
  );
}

export { type EditorColumn };
