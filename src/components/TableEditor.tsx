import { AddIcon } from "@solar-icons/solid-v2/bold/add";
import { DisketteIcon } from "@solar-icons/solid-v2/bold/diskette";
import { GripVerticalIcon } from "@solar-icons/solid-v2/bold/grip-vertical";
import { TrashBinMinimalisticIcon } from "@solar-icons/solid-v2/bold/trash-bin-minimalistic";
import { UndoLeftIcon } from "@solar-icons/solid-v2/bold/undo-left";
import type { JSX } from "@solidjs/web";
import {
  createMemo,
  createSignal,
  createUniqueId,
  For,
  onCleanup,
  Show,
  untrack,
  type Accessor,
} from "solid-js";

import FieldGroup from "../group";
import { useLocale } from "../locale";
import { tableClass } from "../styles";
import type { Class } from "../types";
import Button from "./Button";
import Checkbox from "./Checkbox";
import { Notes, type FieldProps } from "./Field";
import Icon from "./Icon";
import { useTableFrame } from "./InViewer";
import ScrollArea from "./ScrollArea";
import { nextSort, SortButton, type Sort } from "./Table";

// what a row's edits, error and selection are kept by
type Key = string | number;

// a column, as a Table's: its heading, and each row's field in it
type EditorColumn<T> = {
  // over it, for sighted users; screen readers read each field's own label
  label: string;
  // a row's field, given a hidden label that says which row, e.g. "Price of item 2"; the add
  // row's index is rows.length, the row it'll be
  cell: (row: Accessor<T>, set: (row: T) => void, index: number) => JSX.Element;
  // as a grid track, e.g. "5rem", not sized by what's in it, as each row is its own grid; shares
  // what's left otherwise
  width?: string;
  // its heading sorts the rows shown by it
  sort?: (a: T, b: T) => number;
};

const fieldsOf = (row: Element | null | undefined) => [
    ...(row?.querySelectorAll<HTMLInputElement>("input:not([data-own] *), select, textarea") ?? []),
  ],
  // drawn next frame, so focus waits for it
  focusFirst = (row: () => Element | null | undefined) =>
    requestAnimationFrame(() => fieldsOf(row())[0]?.focus()),
  same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b),
  // where an index goes as a row moves from one place to another, or is removed (to undefined)
  shift = (from: number, to: number | undefined) => (at: number) => {
    if (at === from) return to;
    if (to === undefined) return at > from ? at - 1 : at;
    if (from < to && at > from && at <= to) return at - 1;
    if (from > to && at >= to && at < from) return at + 1;
    return at;
  },
  // which way a row moves with an arrow key
  steps: Record<string, number> = { ArrowUp: -1, ArrowDown: 1 };

// rows of the same fields, edited in place as a table, with a last row to add another, e.g.
// an invoice's items or a list of variables; a group, named by its label
export default function TableEditor<T>(
  props: FieldProps & {
    rows: T[];
    // false, or a promise of it, refuses the change, e.g. when saving it failed, keeping what's typed
    setRows: (rows: T[]) => unknown;
    // the add row's values, and so a new row's
    blank: () => T;
    columns: EditorColumn<T>[];
    // the add button's label
    add?: string;
    // why a row can't be added or saved, e.g. a name that's taken; shown under it
    check?: (row: T, rows: T[], index: number) => string | undefined;
    // a row's edits wait to be saved, with enter or its save button, or undone, with escape or
    // its undo button, rather than being set as they're typed
    drafts?: boolean;
    // what tells a row apart, e.g. its id, so its edits, error and selection stay with it when rows
    // change from elsewhere, e.g. filtered, reloaded or sorted; by its index otherwise
    key?: (row: T) => string;
    // rows can be moved: dragged by a handle, or with its arrow keys, or alt and the arrow keys
    reorder?: boolean;
    // more buttons for a row, before its remove button, e.g. Actions
    actions?: (row: Accessor<T>, index: number) => JSX.Element;
    // rows can be selected, and these act on them, in the header in place of the headings
    bulk?: (selected: number[], clear: () => void) => JSX.Element;
    disabled?: boolean;
    class?: Class;
  },
) {
  const words = useLocale();
  // the add row's fields belong to no form, so a form isn't submitted with them, or stopped by them
  const detached = createUniqueId(),
    [draft, setDraft] = createSignal<T>(() => props.blank()),
    [addError, setAddError] = createSignal<string>(),
    // the add row is drawn afresh once added, which clears its fields' errors
    [round, setRound] = createSignal(0),
    // by the row's key, or index in rows: its unsaved edits, why they couldn't be saved, and if selected
    [edits, setEdits] = createSignal(new Map<Key, T>()),
    [errors, setErrors] = createSignal(new Map<Key, string>()),
    [chosen, setChosen] = createSignal<Key[]>([]),
    [sort, setSort] = createSignal<Sort>(),
    // the row being dragged, and the gap it'd be dropped in, from 0, over the first row
    [dragging, setDragging] = createSignal<number>(),
    [gap, setGap] = createSignal<number>(),
    // the add row's index, so its fields are drawn afresh only as rows are added or removed
    count = createMemo(() => props.rows.length),
    // as many as are before the fields: the handle and the checkbox
    lead = () => (props.reorder ? 1 : 0) + (props.bulk ? 1 : 0),
    // the same for every row, which is its own grid, so a change to one lays out only it: none
    // sized by what's in it, but the actions, as wide as the widest row's
    tracks = () =>
      `${props.reorder ? "calc(var(--spacing) * 8) " : ""}${props.bulk ? "calc(var(--fl-inset) + var(--spacing) * 4.5) " : ""}${props.columns.map((column) => column.width ?? "minmax(0, 1fr)").join(" ")} var(--fl-actions, auto)`,
    // the rows' indices, in the order shown; re-sorted as they're saved, or added and removed
    // when typed into as they're set, so a row isn't moved out from under what's typed
    order = createMemo(() => {
      const by = sort();
      void (props.drafts ? props.rows : props.rows.length);
      return untrack(() => {
        const indices = props.rows.map((_, at) => at),
          compare = by && props.columns.find((column) => column.label === by.by)?.sort;
        return compare
          ? indices.sort((a, b) => by.dir * compare(props.rows[a], props.rows[b]))
          : indices;
      });
    }),
    // moved by hand only in their own order
    movable = () => props.reorder && !sort(),
    keyOf = (at: number): Key => (props.key ? props.key(props.rows[at]) : at),
    // looked up once a row, rather than searched, so selecting stays quick with many rows
    chosenKeys = createMemo(() => new Set(chosen())),
    isChosen = (at: number) => chosenKeys().has(keyOf(at)),
    // as indices; those since gone, e.g. removed elsewhere, drop out
    selected = createMemo(() => props.rows.map((_, at) => at).filter(isChosen)),
    clear = () => setChosen([]),
    valueOf = (at: number) => edits().get(keyOf(at)) ?? props.rows[at],
    edited = (at: number) =>
      edits().has(keyOf(at)) && !same(edits().get(keyOf(at)), props.rows[at]),
    errorOf = (at: number) =>
      errors().get(keyOf(at))
      ?? (props.drafts ? undefined : props.check?.(props.rows[at], props.rows, at));
  let $table: HTMLDivElement | undefined,
    $rows: HTMLUListElement | undefined,
    $add: HTMLDivElement | undefined,
    // the row being dragged, from the start, before it's dimmed
    dragged: number | undefined;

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
    measure = ($el: HTMLElement) => measured.observe($el);
  onCleanup(() => measured.disconnect());

  // what's kept by index follows its row; by key, it already does
  const remap = (to: (at: number) => number | undefined) => {
      if (props.key) return;
      const at = (key: Key) => to(key as number),
        map = <V,>(from: Map<Key, V>) =>
          new Map(
            [...from].flatMap(([key, v]) =>
              at(key) === undefined ? [] : [[at(key)!, v] as const],
            ),
          );
      setEdits(map);
      setErrors(map);
      setChosen((all) => all.map(at).filter((key) => key !== undefined));
    },
    forget = <V,>(set: (fn: (map: Map<Key, V>) => Map<Key, V>) => void, key: Key) =>
      set((map) => {
        const next = new Map(map);
        next.delete(key);
        return next;
      }),
    commit = async (rows: T[]) => (await props.setRows(rows)) !== false;

  // each field is checked as a form would, which shows its error and focuses the first
  const add = async () => {
      if (!fieldsOf($add).every((field) => field.checkValidity())) return;
      const row = draft(),
        error = props.check?.(row, props.rows, props.rows.length);
      setAddError(error);
      if (error || !(await commit([...props.rows, row]))) return;
      setDraft(() => props.blank());
      setRound((round) => round + 1);
      focusFirst(() => $add);
    },
    set = (at: number, row: T) => {
      forget(setErrors, keyOf(at));
      if (props.drafts) setEdits((map) => new Map(map).set(keyOf(at), row));
      else void commit(props.rows.map((one, i) => (i === at ? row : one)));
    },
    save = async (at: number) => {
      const key = keyOf(at),
        row = edits().get(key);
      if (row === undefined) return;
      const error = props.check?.(row, props.rows, at);
      if (error) return void setErrors((map) => new Map(map).set(key, error));
      if (edited(at) && !(await commit(props.rows.map((one, i) => (i === at ? row : one))))) return;
      forget(setEdits, key);
    },
    undo = (at: number) => {
      forget(setEdits, keyOf(at));
      forget(setErrors, keyOf(at));
    },
    // focus moves to the row shown in its place, or the add row
    remove = async (at: number) => {
      const shown = order().indexOf(at),
        left = props.rows.length - 1,
        key = keyOf(at);
      if (!(await commit(props.rows.filter((_, i) => i !== at)))) return;
      // its key could come back, e.g. added again, without what was typed into it
      if (props.key) {
        forget(setEdits, key);
        forget(setErrors, key);
      }
      remap(shift(at, undefined));
      focusFirst(() => (shown < left ? $rows?.children[shown] : $add));
    },
    // focus follows the row, to what had it: its handle, or the same field
    move = (from: number, to: number, focus?: (row: Element) => HTMLElement | null | undefined) => {
      if (to < 0 || to >= props.rows.length || to === from) return;
      const rows = [...props.rows];
      rows.splice(to, 0, ...rows.splice(from, 1));
      void commit(rows).then((ok) => {
        if (!ok) return;
        remap(shift(from, to));
        if (focus)
          requestAnimationFrame(() => {
            const $row = $rows?.children[to];
            if ($row) focus($row)?.focus();
          });
      });
    },
    // the gap a dragged row is over, from 0, over the first row; either side of itself is where
    // it already is, marked too, and dropped there it stays
    over = (clientY: number) => {
      const rows = [...($rows?.children ?? [])],
        at = rows.findIndex((row) => {
          const { top, bottom } = row.getBoundingClientRect();
          return clientY < (top + bottom) / 2;
        });
      return at === -1 ? rows.length : at;
    },
    accept = (event: DragEvent) => {
      // not what's dragged in from elsewhere, e.g. files
      if (dragged === undefined) return;
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
      setGap(over(event.clientY));
    },
    row = [
      "relative items-start gap-x-1 py-1.5",
      "grid grid-cols-(--fl-tracks)",
      // a Switch or Checkbox as a field: centred on the fields' line, under its heading
      "[&>label]:h-10 [&>label]:items-center [&>label]:pl-(--fl-inset)",
      // the row's ring is its fields' focus and error, as they're drawn bare
      "ring-inset ring-fl-accent has-[input:focus,textarea:focus]:ring-2",
      "has-aria-invalid:ring-1 has-aria-invalid:ring-fl-danger",
      // its fields' notes and its own, in line with the fields' text
      "[&_[data-note]]:px-(--fl-inset)",
    ],
    // its row is dragged only once its handle is pressed
    grip = (on: boolean) => (event: { currentTarget: HTMLElement }) => {
      const $row = event.currentTarget.closest("li");
      if ($row) $row.draggable = on;
    },
    // as wide as its buttons, which the column is measured to fit, at its end
    actionsClass = "justify-self-end w-max flex items-center gap-0.5 h-10 pr-(--fl-inset)",
    // the line between two rows that a dragged one would be dropped on
    line = "before:absolute before:inset-x-0 before:h-0.5 before:bg-fl-accent before:z-1",
    // a row's own error, or the new row's, drawn as a field's
    note = (error: string | undefined) => (
      <div data-own style={{ "grid-column": `${lead() + 1} / -1` }}>
        <Notes id={createUniqueId()} error={error} />
      </div>
    );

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
        <div
          // native drag and drop; every part accepts, so the cursor doesn't flash to no-drop
          onDragEnter={accept}
          onDragOver={accept}
          onDragLeave={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node)) setGap(undefined);
          }}
          onDrop={(event) => {
            const from = dragged,
              to = gap();
            if (from === undefined) return;
            event.preventDefault();
            if (to !== undefined) move(from, to > from ? to - 1 : to);
          }}
          class={[frame.surface, "min-w-xl text-sm"]}
        >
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
              "[&_[data-bone]:not(select,button,[type=checkbox])]:border-transparent [&_[data-bone]:not(select,button,[type=checkbox])]:bg-transparent",
              "[&_[data-bone]:not(select,button,[type=checkbox])]:ring-0 [&_[data-bone]:not(select,button,[type=checkbox])]:outline-none",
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
                            dir={sort()?.by === heading().label ? sort()?.dir : undefined}
                            onClick={() => setSort((now) => nextSort(now, heading().label))}
                            class={tableClass.inset}
                          />
                        </Show>
                      )}
                    </For>
                  }
                >
                  {/* stuck past the checkbox column: its inset, the 18px box and the gap */}
                  <div
                    style={{ "grid-column": `${lead() + 1} / -1` }}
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
              </div>
            </Show>
            <Show when={props.rows.length}>
              <ul ref={(el) => ($rows = el)} role="list" class={tableClass.rows}>
                {/* by position, so a row being typed in is kept as its values change */}
                <For each={order()} keyed={false}>
                  {(at, shown) => {
                    // memos, so a change to another row, which makes rows anew, doesn't redraw
                    // this one's fields or check it again
                    const value = createMemo(() => valueOf(at())),
                      error = createMemo(() => errorOf(at())),
                      // and so its classes are redrawn only as these flip, not as each drag step
                      // or selection changes every row
                      lifted = createMemo(() => dragging() === at()),
                      ticked = createMemo(() => !!props.bulk && isChosen(at())),
                      above = createMemo(() => gap() === shown),
                      below = createMemo(
                        () => gap() === props.rows.length && shown === props.rows.length - 1,
                      );
                    return (
                      <li
                        // only once its handle is pressed, so text in its fields can be selected
                        onDragStart={(event) => {
                          if (!event.currentTarget.draggable) return;
                          event.dataTransfer?.setData("text/plain", "");
                          if (event.dataTransfer) event.dataTransfer.effectAllowed = "move";
                          // dimmed once the browser has its picture of it, to follow the pointer
                          const from = (dragged = at());
                          requestAnimationFrame(() => setDragging(from));
                        }}
                        onDragEnd={(event) => {
                          event.currentTarget.draggable = false;
                          dragged = undefined;
                          setDragging(undefined);
                          setGap(undefined);
                        }}
                        class={[
                          "group",
                          row,
                          // off screen, not laid out, so the first draw and each change are quick
                          "[content-visibility:auto] [contain-intrinsic-size:auto_--spacing(13)]",
                          lifted() && "opacity-60",
                          ticked() ? "bg-fl-selected" : tableClass.hover,
                          error() && "ring-1 ring-fl-danger",
                          above() && [line, "before:top-0"],
                          below() && [
                            "after:absolute after:inset-x-0 after:h-0.5 after:bg-fl-accent after:z-1",
                            "after:bottom-0",
                          ],
                        ]}
                        onKeyDown={(event) => {
                          const target = event.target as HTMLInputElement,
                            field = fieldsOf(event.currentTarget).indexOf(target);
                          if (field === -1) return;
                          if (props.drafts && event.key === "Enter" && target.tagName === "INPUT") {
                            event.preventDefault();
                            void save(at());
                          } else if (
                            props.drafts
                            && event.key === "Escape"
                            && edits().has(keyOf(at()))
                          ) {
                            event.preventDefault();
                            undo(at());
                          } else if (movable() && event.altKey) {
                            const by = steps[event.key];
                            if (!by) return;
                            event.preventDefault();
                            move(at(), at() + by, ($row) => fieldsOf($row)[field]);
                          }
                        }}
                      >
                        <Show when={props.reorder}>
                          <button
                            type="button"
                            data-own
                            data-handle
                            disabled={!movable()}
                            aria-label={words.moveRow(shown + 1)}
                            aria-keyshortcuts="ArrowUp ArrowDown"
                            onPointerDown={grip(true)}
                            // pressed and let go without dragging
                            onPointerUp={grip(false)}
                            onKeyDown={(event) => {
                              const by = steps[event.key];
                              if (!by) return;
                              event.preventDefault();
                              move(at(), at() + by, ($row) =>
                                $row.querySelector<HTMLElement>("[data-handle]"),
                              );
                            }}
                            class="ml-2 flex items-center justify-center h-10 w-6 rounded-md text-fl-subtle hover:text-fl-fg cursor-grab active:cursor-grabbing disabled:invisible"
                          >
                            <GripVerticalIcon aria-hidden="true" class="size-4" />
                          </button>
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
                          {(column) => (
                            <>{column().cell(value, (next) => set(at(), next), shown)}</>
                          )}
                        </For>
                        {/* save and undo once edited; otherwise shown on hover or focus, as in a
                        table, and always on touch */}
                        <span ref={measure} data-own data-actions class={actionsClass}>
                          <Show
                            when={edited(at())}
                            fallback={
                              <span class="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 pointer-coarse:opacity-100">
                                {props.actions?.(value, shown)}
                                <Button
                                  size="small"
                                  variant="danger"
                                  label={words.removeRow(shown + 1)}
                                  onClick={() => remove(at())}
                                >
                                  <Icon>
                                    <TrashBinMinimalisticIcon />
                                  </Icon>
                                </Button>
                              </span>
                            }
                          >
                            <Button
                              size="small"
                              label={words.saveRow(shown + 1)}
                              variant="accent"
                              onClick={() => save(at())}
                            >
                              <Icon>
                                <DisketteIcon />
                              </Icon>
                            </Button>
                            <Button
                              size="small"
                              label={words.undoRow(shown + 1)}
                              variant="danger"
                              onClick={() => undo(at())}
                            >
                              <Icon>
                                <UndoLeftIcon />
                              </Icon>
                            </Button>
                          </Show>
                        </span>
                        {note(error())}
                      </li>
                    );
                  }}
                </For>
              </ul>
            </Show>
            <For each={[round()]}>
              {() => (
                <div
                  ref={(el) => {
                    $add = el;
                    // as its fields are drawn, which in async content can be after it is
                    const detach = () => {
                      for (const field of fieldsOf(el)) field.setAttribute("form", detached);
                    };
                    queueMicrotask(detach);
                    new MutationObserver(detach).observe(el, { childList: true, subtree: true });
                  }}
                  onKeyDown={(event) => {
                    if (event.key !== "Enter" || !(event.target instanceof HTMLInputElement))
                      return;
                    event.preventDefault();
                    // left blank, it submits the form it's in, as enter in its other fields does
                    if (same(draft(), props.blank()))
                      return void event.currentTarget.closest("form")?.requestSubmit();
                    void add();
                  }}
                  class={[row, addError() && "ring-1 ring-fl-danger"]}
                >
                  <Show when={props.reorder}>
                    <span data-own />
                  </Show>
                  <Show when={props.bulk}>
                    <span data-own />
                  </Show>
                  <For each={props.columns} keyed={false}>
                    {(column) => (
                      <>
                        {column().cell(
                          draft,
                          (next) => {
                            setAddError(undefined);
                            setDraft(() => next);
                          },
                          count(),
                        )}
                      </>
                    )}
                  </For>
                  <span ref={measure} data-own data-actions class={actionsClass}>
                    <Button
                      size="small"
                      label={props.add ?? words.add}
                      variant={same(draft(), props.blank()) ? undefined : "accent"}
                      onClick={() => void add()}
                    >
                      <Icon>
                        <AddIcon />
                      </Icon>
                    </Button>
                  </span>
                  {note(addError())}
                </div>
              )}
            </For>
          </div>
        </div>
      </ScrollArea>
    </FieldGroup>
  );
}

export { type EditorColumn };
