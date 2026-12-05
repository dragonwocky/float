import ArrowDown from "@lucide/solid/icons/arrow-down";
import ArrowUp from "@lucide/solid/icons/arrow-up";
import GripVertical from "@lucide/solid/icons/grip-vertical";
import Plus from "@lucide/solid/icons/plus";
import Save from "@lucide/solid/icons/save";
import Trash from "@lucide/solid/icons/trash";
import Undo from "@lucide/solid/icons/undo-2";
import type { JSX } from "@solidjs/web";
import {
  createMemo,
  createSignal,
  createUniqueId,
  For,
  Show,
  untrack,
  type Accessor,
} from "solid-js";

import { surfaceClass, tableClass } from "../styles";
import type { Class } from "../types";
import Action from "./Action";
import Checkbox from "./Checkbox";
import Field from "./Field";
import Icon from "./Icon";

// what a row's edits, error and selection are kept by
type Key = string | number;

// a column's heading, which sorts the rows shown by it when given a comparison
type Heading<T> = string | { label: string; sort?: (a: T, b: T) => number };

const fieldsOf = (row: Element | null | undefined) => [
    ...(row?.querySelectorAll<HTMLInputElement>("input:not([data-own] *), select, textarea") ?? []),
  ],
  // drawn next frame, so focus waits for it
  focusFirst = (row: () => Element | null | undefined) =>
    requestAnimationFrame(() => fieldsOf(row())[0]?.focus()),
  same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b),
  // where an index goes as a row moves from one place to another, or is removed (to undefined)
  shift = (from: number, to: number | undefined) => (at: number) =>
    at === from
      ? to
      : to === undefined
        ? at > from
          ? at - 1
          : at
        : from < to && at > from && at <= to
          ? at - 1
          : from > to && at >= to && at < from
            ? at + 1
            : at;

// rows of the same fields, edited in place as a table, with a last row to add another, e.g.
// an invoice's items or a list of variables; a group, named by its label
export default function TableEditor<T>(props: {
  label: string;
  hideLabel?: boolean;
  rows: T[];
  // false, or a promise of it, refuses the change, e.g. when saving it failed, keeping what's typed
  setRows: (rows: T[]) => unknown;
  // the add row's values, and so a new row's
  blank: () => T;
  // a row's fields, one per column, given hidden labels that say which row, e.g. "Price of
  // item 2"; the add row's index is rows.length, the row it'll be
  children: (row: Accessor<T>, set: (row: T) => void, index: number) => JSX.Element;
  // the columns' widths, as grid-template-columns, e.g. "1fr 5rem 7rem"; equal by default
  columns?: string;
  // over the columns, for sighted users; screen readers read each field's own label
  headings?: Heading<T>[];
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
  hint?: string;
  error?: string;
  disabled?: boolean;
  class?: Class;
}) {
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
    [sort, setSort] = createSignal<{ by: number; dir: 1 | -1 }>(),
    // the row being dragged, and the gap it'd be dropped in, from 0, over the first row
    [dragging, setDragging] = createSignal<number>(),
    [gap, setGap] = createSignal<number>(),
    headings = () =>
      (props.headings ?? []).map((one) => (typeof one === "string" ? { label: one } : one)),
    // as many as are before the fields: the checkbox
    lead = () => (props.bulk ? 1 : 0),
    columns = () =>
      `${"auto ".repeat(lead())}${props.columns ?? `repeat(${props.headings?.length ?? 1}, minmax(0, 1fr))`} auto`,
    // the rows' indices, in the order shown; re-sorted as they're saved, or added and removed
    // when typed into as they're set, so a row isn't moved out from under what's typed
    order = createMemo(() => {
      const by = sort(),
        length = props.drafts ? props.rows : props.rows.length;
      void length;
      return untrack(() => {
        const indices = props.rows.map((_, at) => at),
          compare = by && headings()[by.by]?.sort;
        return compare
          ? indices.sort((a, b) => by.dir * compare(props.rows[a], props.rows[b]))
          : indices;
      });
    }),
    // moved by hand only in their own order
    movable = () => props.reorder && !sort(),
    keyOf = (at: number): Key => (props.key ? props.key(props.rows[at]) : at),
    // as indices; those since gone, e.g. removed elsewhere, drop out
    selected = () => props.rows.map((_, at) => at).filter((at) => chosen().includes(keyOf(at))),
    clear = () => setChosen([]),
    valueOf = (at: number) => edits().get(keyOf(at)) ?? props.rows[at],
    edited = (at: number) =>
      edits().has(keyOf(at)) && !same(edits().get(keyOf(at)), props.rows[at]),
    errorOf = (at: number) =>
      errors().get(keyOf(at))
      ?? (props.drafts ? undefined : props.check?.(props.rows[at], props.rows, at));
  let $rows: HTMLUListElement | undefined,
    $add: HTMLDivElement | undefined,
    // the row being dragged, from the start, before it's dimmed
    dragged: number | undefined;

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
    forget = <V,>(set: (fn: (map: Map<Key, V>) => Map<Key, V>) => void, at: number) => {
      const key = keyOf(at);
      set((map) => {
        const next = new Map(map);
        next.delete(key);
        return next;
      });
    },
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
      forget(setErrors, at);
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
      setEdits((map) => {
        const next = new Map(map);
        next.delete(key);
        return next;
      });
    },
    undo = (at: number) => {
      forget(setEdits, at);
      forget(setErrors, at);
    },
    // focus moves to the row shown in its place, or the add row
    remove = async (at: number) => {
      const shown = order().indexOf(at),
        left = props.rows.length - 1;
      const key = keyOf(at);
      if (!(await commit(props.rows.filter((_, i) => i !== at)))) return;
      // its key could come back, e.g. added again, without what was typed into it
      const drop = <V,>(map: Map<Key, V>) => new Map([...map].filter(([one]) => one !== key));
      if (props.key) {
        setEdits(drop);
        setErrors(drop);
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
      // 3px, with a field's 1px border and 12px padding, puts its text 16px in, as a Table's is
      "relative col-span-full items-start gap-x-1 px-0.75 py-1.5",
      "grid grid-cols-subgrid",
      // a Switch or Checkbox as a field: centred on the fields' line, under its heading
      "[&>label]:h-8 [&>label]:items-center [&>label]:pl-3.25",
      // the row's ring is its fields' focus and error, as they're drawn bare
      "ring-inset ring-sp-accent has-[input:focus,textarea:focus]:ring-2",
      "has-aria-invalid:ring-1 has-aria-invalid:ring-sp-danger",
    ],
    // the line between two rows that a dragged one would be dropped on
    line = "before:absolute before:inset-x-0 before:h-0.5 before:bg-sp-accent before:z-1",
    note = (error: string | undefined) => (
      <p
        data-own
        data-note
        aria-live="polite"
        style={{ "grid-column": `${lead() + 1} / -1` }}
        class="px-3 empty:hidden text-xs text-sp-danger"
      >
        {error}
      </p>
    );

  return (
    <Field
      group
      label={props.label}
      hideLabel={props.hideLabel}
      hint={props.hint}
      error={props.error}
      disabled={props.disabled}
      class={props.class}
    >
      {() => (
        // too narrow for its columns, it scrolls sideways rather than squashing them; with room
        // to its left for the handles, which sit outside it
        <div class={["@container overflow-x-auto", props.reorder && "-ml-10 pl-10"]}>
          <div
            // the browser's own drag and drop, so the row follows the pointer; escape, or dropping
            // it elsewhere, cancels it. all of it takes the drop, entering any part of it too, so
            // the cursor doesn't flash to no-drop between its parts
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
            class={[surfaceClass({}), "min-w-xl text-sm"]}
          >
            <div
              style={{
                "grid-template-columns": columns(),
              }}
              class={[
                ["grid", tableClass.rows],
                // the rows at its corners are rounded as it is, as it doesn't clip them, to leave the handles outside
                "[&>:first-child]:rounded-t-(--sp-inner) [&>ul:first-child>li:first-child]:rounded-t-(--sp-inner) [&>:last-child]:rounded-b-(--sp-inner)",
                // fields are bare, so typed text lines up with the headings; the row draws the rest
                "[&_[data-bone]:not(select,[type=checkbox])]:border-transparent [&_[data-bone]:not(select,[type=checkbox])]:bg-transparent",
                "[&_[data-bone]:not(select,[type=checkbox])]:ring-0 [&_[data-bone]:not(select,[type=checkbox])]:outline-none",
              ]}
            >
              <Show when={props.headings?.length || (props.bulk && props.rows.length)}>
                {/* padded as a Table's headings are */}
                <div
                  class={[
                    "grid grid-cols-subgrid col-span-full items-center gap-x-1 px-0.75",
                    tableClass.row,
                    tableClass.heading,
                  ]}
                >
                  <Show when={props.bulk}>
                    <span class="flex items-center justify-center w-9">
                      <Checkbox
                        label="Select all rows"
                        hideLabel
                        checked={props.rows.length > 0 && selected().length === props.rows.length}
                        mixed={selected().length > 0 && selected().length < props.rows.length}
                        setChecked={(on) =>
                          setChosen(on ? props.rows.map((_, at) => keyOf(at)) : [])
                        }
                      />
                    </span>
                  </Show>
                  <Show
                    when={props.bulk && selected().length}
                    fallback={
                      <For each={headings()} keyed={false}>
                        {(heading, at) => (
                          <Show
                            when={heading().sort}
                            fallback={
                              <span aria-hidden="true" class="px-3.25">
                                <span data-bone="text">{heading().label}</span>
                              </span>
                            }
                          >
                            <SortButton
                              label={heading().label}
                              dir={sort()?.by === at ? sort()?.dir : undefined}
                              // ascending, then descending, then their own order
                              onClick={() =>
                                setSort((now) =>
                                  now?.by !== at
                                    ? { by: at, dir: 1 }
                                    : now.dir === 1
                                      ? { by: at, dir: -1 }
                                      : undefined,
                                )
                              }
                            />
                          </Show>
                        )}
                      </For>
                    }
                  >
                    <div
                      style={{ "grid-column": `${lead() + 1} / -1` }}
                      class="sticky left-11 w-0 min-w-[min(100%,100cqw-(--spacing(11)))] flex flex-wrap items-center gap-2 pl-3.25 pr-1 font-normal"
                    >
                      <span aria-live="polite">{selected().length} selected</span>
                      <div class="ml-auto flex flex-wrap items-center gap-2">
                        {props.bulk?.(selected(), clear)}
                      </div>
                    </div>
                  </Show>
                </div>
              </Show>
              <Show when={props.rows.length}>
                <ul
                  ref={(el) => ($rows = el)}
                  role="list"
                  class={["grid grid-cols-subgrid col-span-full", tableClass.rows]}
                >
                  {/* by position, so a row being typed in is kept as its values change */}
                  <For each={order()} keyed={false}>
                    {(at, shown) => {
                      const value = () => valueOf(at());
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
                            dragging() === at() && "opacity-60",
                            props.bulk && selected().includes(at()) && "bg-sp-selected",
                            errorOf(at()) && "ring-1 ring-sp-danger",
                            gap() === shown && [line, "before:-top-px before:-translate-y-1/2"],
                            gap() === props.rows.length
                              && shown === props.rows.length - 1 && [
                                "after:absolute after:inset-x-0 after:h-0.5 after:bg-sp-accent after:z-1",
                                "after:-bottom-px after:translate-y-1/2",
                              ],
                          ]}
                          onKeyDown={(event) => {
                            const target = event.target as HTMLInputElement,
                              field = fieldsOf(event.currentTarget).indexOf(target);
                            if (field === -1) return;
                            if (
                              props.drafts
                              && event.key === "Enter"
                              && target.tagName === "INPUT"
                            ) {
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
                              const by = { ArrowUp: -1, ArrowDown: 1 }[event.key];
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
                              aria-label={`Move row ${shown + 1}`}
                              aria-keyshortcuts="ArrowUp ArrowDown"
                              onPointerDown={(event) => {
                                const $row = event.currentTarget.closest("li");
                                if ($row) $row.draggable = true;
                              }}
                              // pressed and let go without dragging
                              onPointerUp={(event) => {
                                const $row = event.currentTarget.closest("li");
                                if ($row) $row.draggable = false;
                              }}
                              onKeyDown={(event) => {
                                const by = { ArrowUp: -1, ArrowDown: 1 }[event.key];
                                if (!by) return;
                                event.preventDefault();
                                move(at(), at() + by, ($row) =>
                                  $row.querySelector<HTMLElement>("[data-handle]"),
                                );
                              }}
                              class="absolute right-full top-1.5 mr-[calc(--spacing(2)+1px)] flex items-center justify-center h-8 w-6 rounded-md text-sp-subtle hover:text-sp-fg cursor-grab active:cursor-grabbing disabled:invisible"
                            >
                              <GripVertical aria-hidden="true" class="size-4" />
                            </button>
                          </Show>
                          <Show when={props.bulk}>
                            <span data-own class="flex items-center justify-center h-8 w-9">
                              <Checkbox
                                label={`Select row ${shown + 1}`}
                                hideLabel
                                checked={selected().includes(at())}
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
                          {props.children(value, (next) => set(at(), next), shown)}
                          {/* save and undo once edited; otherwise shown on hover or focus, as in a
                        table, and always on touch */}
                          <span
                            data-own
                            data-actions
                            class="flex items-center justify-end gap-0.5 h-8"
                          >
                            <Show
                              when={edited(at())}
                              fallback={
                                <span class="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 pointer-coarse:opacity-100">
                                  {props.actions?.(value, shown)}
                                  <Action
                                    label={`Remove row ${shown + 1}`}
                                    tone="danger"
                                    onClick={() => remove(at())}
                                  >
                                    <Icon>
                                      <Trash />
                                    </Icon>
                                  </Action>
                                </span>
                              }
                            >
                              <Action
                                label={`Save row ${shown + 1}`}
                                tone="confirm"
                                onClick={() => save(at())}
                              >
                                <Icon>
                                  <Save />
                                </Icon>
                              </Action>
                              <Action
                                label={`Undo changes to row ${shown + 1}`}
                                tone="discard"
                                onClick={() => undo(at())}
                              >
                                <Icon>
                                  <Undo />
                                </Icon>
                              </Action>
                            </Show>
                          </span>
                          {note(errorOf(at()))}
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
                      // once its fields are drawn
                      queueMicrotask(() => {
                        for (const field of fieldsOf(el)) field.setAttribute("form", detached);
                      });
                    }}
                    onKeyDown={(event) => {
                      if (event.key !== "Enter" || !(event.target instanceof HTMLInputElement))
                        return;
                      event.preventDefault();
                      void add();
                    }}
                    class={[row, addError() && "ring-1 ring-sp-danger"]}
                  >
                    <Show when={props.bulk}>
                      <span data-own class="w-9" />
                    </Show>
                    {props.children(
                      draft,
                      (next) => {
                        setAddError(undefined);
                        setDraft(() => next);
                      },
                      props.rows.length,
                    )}
                    <span data-own data-actions class="flex items-center justify-end h-8">
                      <Action
                        label={props.add ?? "Add"}
                        tone={same(draft(), props.blank()) ? undefined : "confirm"}
                        onClick={() => void add()}
                      >
                        <Icon>
                          <Plus />
                        </Icon>
                      </Action>
                    </span>
                    {note(addError())}
                  </div>
                )}
              </For>
            </div>
          </div>
        </div>
      )}
    </Field>
  );
}

// a column's heading: sorts by it, or flips the order, or puts them back in their own
function SortButton(props: { label: string; dir?: 1 | -1; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={`Sort by ${props.label.toLowerCase()}${
        props.dir === 1 ? ", ascending" : props.dir === -1 ? ", descending" : ""
      }`}
      onClick={props.onClick}
      class="relative flex items-center gap-1 px-3.25 text-left font-medium hover:text-sp-fg cursor-pointer after:absolute after:-inset-2"
    >
      <span data-bone="text">{props.label}</span>
      <Show when={props.dir}>
        <Show when={props.dir === 1} fallback={<ArrowDown aria-hidden="true" class="size-3" />}>
          <ArrowUp aria-hidden="true" class="size-3" />
        </Show>
      </Show>
    </button>
  );
}

export { type Heading };
