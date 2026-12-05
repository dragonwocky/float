import ArrowDown from "@lucide/solid/icons/arrow-down";
import ArrowUp from "@lucide/solid/icons/arrow-up";
import type { JSX } from "@solidjs/web";
import { createMemo, createSignal, For, Show } from "solid-js";

import { surfaceClass, tableClass } from "../styles";
import type { Class } from "../types";

type Column<T> = {
  label: string;
  cell: (row: T) => JSX.Element;
  // names its row, e.g. the first column of names
  header?: boolean;
  // on its cells, e.g. font-mono or tabular-nums
  class?: Class;
  // its heading is a button that sorts the rows by it
  sort?: (a: T, b: T) => number;
};

// the column the rows are sorted by, and which way
type Sort = { by: number; dir: 1 | -1 };

// ascending, then descending, then back to their own order
const nextSort = (now: Sort | undefined, by: number): Sort | undefined =>
  now?.by !== by ? { by, dir: 1 } : now.dir === 1 ? { by, dir: -1 } : undefined;

// rows of values under labelled columns; scrolls in both directions under a sticky header. it has
// no caption: the section it's in, and its heading, say what it shows
export default function Table<T>(props: {
  columns: Column<T>[];
  rows: T[];
  // shown in place of rows, when there are none
  empty?: string;
  class?: Class;
}) {
  const [sort, setSort] = createSignal<Sort>(),
    rows = createMemo(() => {
      const by = sort(),
        compare = by && props.columns[by.by]?.sort;
      return compare ? props.rows.toSorted((a, b) => by.dir * compare(a, b)) : props.rows;
    });
  return (
    // focusable, so it scrolls with the keyboard
    <div
      tabindex="0"
      class={[surfaceClass({}), "overflow-auto focus-visible:-outline-offset-2", props.class]}
    >
      <table class="w-full border-separate border-spacing-0 text-sm text-left">
        <thead class="sticky top-0 z-1">
          <tr>
            <For each={props.columns}>
              {(column, at) => (
                <th
                  scope="col"
                  aria-sort={
                    sort()?.by !== at() ? undefined : sort()?.dir === 1 ? "ascending" : "descending"
                  }
                  class={[
                    "h-11 py-4 align-top",
                    tableClass.header,
                    tableClass.inset,
                    tableClass.heading,
                  ]}
                >
                  <Show when={column.sort} fallback={<span data-bone="text">{column.label}</span>}>
                    <SortButton
                      label={column.label}
                      dir={sort()?.by === at() ? sort()?.dir : undefined}
                      onClick={() => setSort((now) => nextSort(now, at()))}
                    />
                  </Show>
                </th>
              )}
            </For>
          </tr>
        </thead>
        {/* a row with a line under it is as much taller, as a List's or TableEditor's is */}
        <tbody class="[&>tr:not(:last-child)>*]:border-b [&>tr:not(:last-child)>*]:h-[calc(--spacing(11)+1px)] [&>tr>*]:border-sp-border">
          <For
            each={rows()}
            fallback={
              <tr>
                <td colspan={props.columns.length} class={tableClass.empty}>
                  {props.empty ?? "Nothing to show."}
                </td>
              </tr>
            }
          >
            {(row) => (
              <tr class={tableClass.hover}>
                <For each={props.columns}>
                  {(column) => (
                    <Show
                      when={column.header}
                      fallback={
                        <td class={["h-11 py-4 align-top", tableClass.inset, column.class]}>
                          <span data-bone="text">{column.cell(row)}</span>
                        </td>
                      }
                    >
                      <th
                        scope="row"
                        class={["h-11 py-4 align-top font-medium", tableClass.inset, column.class]}
                      >
                        <span data-bone="text">{column.cell(row)}</span>
                      </th>
                    </Show>
                  )}
                </For>
              </tr>
            )}
          </For>
        </tbody>
      </table>
    </div>
  );
}

// a column's heading: sorts by it, or flips the order, or puts them back in their own
function SortButton(props: { label: string; dir?: 1 | -1; onClick: () => void; class?: Class }) {
  return (
    <button
      type="button"
      aria-label={`Sort by ${props.label.toLowerCase()}${
        props.dir === 1 ? ", ascending" : props.dir === -1 ? ", descending" : ""
      }`}
      onClick={props.onClick}
      class={[
        "relative flex items-center gap-1 text-left font-medium hover:text-sp-fg cursor-pointer",
        // a larger area to press
        "after:absolute after:-inset-2",
        props.class,
      ]}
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

export { nextSort, SortButton, type Column, type Sort };
