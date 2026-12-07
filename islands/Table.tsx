import ArrowDown from "@lucide/solid/icons/arrow-down";
import ArrowUp from "@lucide/solid/icons/arrow-up";
import { dynamic, type JSX } from "@solidjs/web";
import { createMemo, createSignal, For, Show } from "solid-js";

import { bleedClass, surfaceClass, tableClass } from "../styles";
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

const orders = { 1: "ascending", [-1]: "descending" } as const;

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
  // where a row links to: the whole row is clickable, as a List's Row is, by a link in its header
  // cell (or its first), which covers the row, so its other cells can't hold controls
  href?: (row: T) => string;
  class?: Class;
}) {
  const [sort, setSort] = createSignal<Sort>(),
    rows = createMemo(() => {
      const by = sort(),
        compare = by && props.columns[by.by]?.sort;
      return compare ? props.rows.toSorted((a, b) => by.dir * compare(a, b)) : props.rows;
    }),
    // the column whose cell links its row
    linkAt = () =>
      Math.max(
        0,
        props.columns.findIndex((column) => column.header),
      ),
    // which way the rows are sorted by a column, if they are
    dir = (at: number) => (sort()?.by === at ? sort()?.dir : undefined);
  return (
    // focusable, so it scrolls with the keyboard
    <div
      tabindex="0"
      class={[
        surfaceClass({ table: true }),
        bleedClass,
        "overflow-auto focus-visible:-outline-offset-2",
        props.class,
      ]}
    >
      <table class="w-full border-separate border-spacing-0 text-sm text-left">
        <thead class="sticky top-0 z-1">
          <tr>
            <For each={props.columns}>
              {(column, at) => (
                <th
                  scope="col"
                  aria-sort={dir(at()) && orders[dir(at())!]}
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
                      dir={dir(at())}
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
              <tr
                class={[
                  tableClass.hover,
                  props.href && [
                    "relative cursor-pointer",
                    "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-sp-accent has-[a:focus-visible]:-outline-offset-2",
                  ],
                ]}
              >
                <For each={props.columns}>
                  {(column, at) => {
                    const Cell = dynamic(() => (column.header ? "th" : "td"));
                    return (
                      <Cell
                        scope={column.header ? "row" : undefined}
                        class={[
                          "h-11 py-4 align-top",
                          column.header && "font-medium",
                          tableClass.inset,
                          column.class,
                        ]}
                      >
                        <Show
                          when={props.href && at() === linkAt()}
                          fallback={<span data-bone="text">{column.cell(row)}</span>}
                        >
                          <a
                            href={props.href!(row)}
                            data-bone="text"
                            class="after:absolute after:inset-0 focus-visible:outline-none"
                          >
                            {column.cell(row)}
                          </a>
                        </Show>
                      </Cell>
                    );
                  }}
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
      aria-label={`Sort by ${props.label.toLowerCase()}${props.dir ? `, ${orders[props.dir]}` : ""}`}
      onClick={props.onClick}
      class={[
        "relative flex items-center gap-1 text-left font-medium hover:text-sp-fg cursor-pointer",
        // a larger area to press
        "after:absolute after:-inset-2",
        props.class,
      ]}
    >
      <span data-bone="text">{props.label}</span>
      {/* kept while unsorted, but hidden, so sorting doesn't shift the heading */}
      <Show
        when={props.dir === -1}
        fallback={<ArrowUp aria-hidden="true" class={props.dir ? "size-3" : "size-3 invisible"} />}
      >
        <ArrowDown aria-hidden="true" class="size-3" />
      </Show>
    </button>
  );
}

export { nextSort, SortButton, type Column, type Sort };
