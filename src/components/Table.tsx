import { ArrowDownIcon } from "@solar-icons/solid-v2/bold/arrow-down";
import { ArrowUpIcon } from "@solar-icons/solid-v2/bold/arrow-up";
import { dynamic, type JSX } from "@solidjs/web";
import {
  createContext,
  createMemo,
  createSignal,
  For,
  Show,
  useContext,
  type ParentProps,
} from "solid-js";

import { useLocale } from "../locale";
import { relative } from "../router";
import { emptyClass, emptyTextClass, tableClass } from "../styles";
import type { Class } from "../types";
import { useTableFrame } from "./InFrame";
import ScrollArea from "./ScrollArea";

type Column<T> = {
  /** Its heading. */
  label: string;
  /** What a Sort names it by, if not its label, e.g. when columns can be hidden or relabelled. */
  key?: string;
  /** Each row's cell in it. */
  cell: (row: T) => JSX.Element;
  /** Names its row, e.g. the first column of names. */
  header?: boolean;
  /** On its cells, e.g. `font-mono` or `tabular-nums`. */
  class?: Class;
  /** Lines its heading and cells up on the right, e.g. for amounts. */
  align?: "end";
  /** Drawn in place of its label in the header, e.g. a Checkbox that selects every row; the label still names it. */
  heading?: JSX.Element;
  /** Its cell in a row under the rest, e.g. a total. */
  footer?: JSX.Element;
  /** Makes its heading a button that sorts the rows by it; `true` when `setSort` sorts them instead. */
  sort?: ((a: T, b: T) => number) | true;
};

// the column the rows are sorted by, and which way
type Sort = {
  /** The column's `key`, or its label. */
  by: string;
  /** 1 for ascending, -1 for descending. */
  dir: 1 | -1;
};

const orders = { 1: "ascending", [-1]: "descending" } as const;

// ascending, then descending, then back to their own order
const nextSort = (now: Sort | undefined, by: string): Sort | undefined =>
    now?.by !== by ? { by, dir: 1 } : now.dir === 1 ? { by, dir: -1 } : undefined,
  keyOf = (column: { key?: string; label: string }) => column.key ?? column.label;

// rows of values under labelled columns; scrolls in both directions under a sticky header. the
// section it's in, and its heading, say what it shows; a caption under it says more, e.g. a count
export default function Table<T>(
  props: ParentProps<{
    /** A TableEmpty, shown when there are no rows; without one, it says there's nothing to show. */
    children?: JSX.Element;
    /**
     * `{ label, key?, cell(row), header?, class?, align?, heading?, footer?, sort? }`; `key` names
     * it in a `Sort` in place of its label, `header` makes a column name its rows, `class` is on
     * its cells, `align: "end"` lines it up on the right, e.g. for amounts, `heading` is drawn in
     * place of its label, e.g. a Checkbox that selects every row, `footer` is its cell in a row
     * under the rest, e.g. a total, and `sort(a, b)` makes its heading a button that sorts the rows
     * by it: ascending, descending, then back to their own order. `sort: true` makes it a button
     * for `setSort` to sort by.
     */
    columns: Column<T>[];
    /** The data. */
    rows: T[];
    /** Pads short, non-empty tables with inert rows, e.g. to keep a page size steady. */
    minRows?: number;
    /** Under it, and read with it, e.g. "4 of 46 users". */
    caption?: string;
    /**
     * Where a row links to: the whole row is clickable, as a List's Row is, by a link in its header
     * cell (or its first), which covers the row; buttons and links in its other cells sit above it.
     */
    href?: (row: T) => string;
    /** Instead, what clicking a row does, by a button in the same place. */
    onClick?: (row: T) => void;
    /**
     * `{ by, dir }`: the column's key or label, and 1 or -1, so hiding columns doesn't move it.
     * Given, the rows come sorted, e.g. by a server sorting every page, and the headings only say
     * which way.
     */
    sort?: Sort;
    /** Called with the sort a heading's pressed for, or undefined to show the rows as given. */
    setSort?: (sort: Sort | undefined) => void;
    /** e.g. a max height, so the header sticks. */
    class?: Class;
  }>,
) {
  const frame = useTableFrame(),
    [ownSort, setOwnSort] = createSignal<Sort>(),
    sort = () => (props.setSort ? props.sort : ownSort()),
    setSort = (next: Sort | undefined) => (props.setSort ?? setOwnSort)(next),
    rows = createMemo(() => {
      const by = sort(),
        compare = by && props.columns.find((column) => keyOf(column) === by.by)?.sort;
      return by && typeof compare === "function"
        ? props.rows.toSorted((a, b) => by.dir * compare(a, b))
        : props.rows;
    }),
    padding = () =>
      rows().length
        ? Array.from({
            length: Math.max(0, Math.ceil(props.minRows ?? 0) - rows().length),
          })
        : [],
    clickable = () => !!(props.href || props.onClick),
    // the column whose cell links its row
    linkAt = () =>
      Math.max(
        0,
        props.columns.findIndex((column) => column.header),
      ),
    // which way the rows are sorted by a column, if they are
    dir = (column: Column<T>) => (sort()?.by === keyOf(column) ? sort()?.dir : undefined),
    footed = () => props.columns.some((column) => column.footer !== undefined);
  return (
    // focusable, so it scrolls with the keyboard
    <ScrollArea
      orientation="both"
      tabindex="0"
      class={[frame.surface, frame.bleed, props.class]}
      viewport="focus-visible:-outline-offset-2"
    >
      <table class="w-full border-separate border-spacing-0 text-sm text-left">
        <Show when={props.caption}>
          <caption class="caption-bottom px-(--fl-inset) py-3 text-left text-sm text-fl-muted border-t border-fl-border">
            {props.caption}
          </caption>
        </Show>
        <thead class="sticky top-0 z-1">
          <tr>
            <For each={props.columns}>
              {(column) => (
                <th
                  scope="col"
                  aria-sort={dir(column) && orders[dir(column)!]}
                  aria-label={column.heading !== undefined ? column.label : undefined}
                  class={[
                    "h-11 py-3 align-middle",
                    tableClass.header,
                    tableClass.inset,
                    tableClass.heading,
                    column.align === "end" && "text-right",
                  ]}
                >
                  <Show
                    when={column.sort}
                    fallback={
                      <Show
                        when={column.heading !== undefined}
                        fallback={<span data-bone="text">{column.label}</span>}
                      >
                        {/* a line tall, so it centres as the labels beside it do */}
                        <span class="flex items-center h-lh">{column.heading}</span>
                      </Show>
                    }
                  >
                    <SortButton
                      label={column.label}
                      dir={dir(column)}
                      onClick={() => setSort(nextSort(sort(), keyOf(column)))}
                      class={column.align === "end" && "ml-auto"}
                    />
                  </Show>
                </th>
              )}
            </For>
          </tr>
        </thead>
        {/* a row with a line under it is as much taller, as a List's or TableEditor's is */}
        <tbody class="[&>tr:not(:last-child)>*]:border-b [&>tr:not(:last-child)>*]:h-[calc(--spacing(11)+1px)] [&>tr>*]:border-fl-border">
          <For
            each={rows()}
            // its TableEmpty, or one saying there's nothing
            fallback={
              <Columns value={() => props.columns.length}>
                {props.children ?? <TableEmpty />}
              </Columns>
            }
          >
            {(row) => (
              <tr
                class={[
                  tableClass.hover,
                  clickable() && [
                    "relative cursor-pointer",
                    "has-[[data-row-link]:focus-visible]:outline-2 has-[[data-row-link]:focus-visible]:outline-fl-accent has-[[data-row-link]:focus-visible]:-outline-offset-2",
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
                          // centred, so badges and buttons share the text's midline; on one line, as
                          // the table scrolls sideways instead
                          "h-11 py-3 align-middle whitespace-nowrap",
                          // small, an icon's button fits the row
                          "has-[>span>button[aria-label]]:py-2",
                          column.header && "font-medium",
                          column.align === "end" && "text-right",
                          tableClass.inset,
                          clickable() && at() !== linkAt() && "[&_:is(a,button)]:relative",
                          column.class,
                        ]}
                      >
                        <Show
                          when={clickable() && at() === linkAt()}
                          fallback={
                            <span
                              data-bone="text"
                              // an icon has no text for its button to be lined up by
                              class={[
                                "has-[>button[aria-label]]:flex items-center gap-1",
                                column.align === "end" && "justify-end",
                              ]}
                            >
                              {column.cell(row)}
                            </span>
                          }
                        >
                          <Show
                            when={props.href}
                            fallback={
                              <button
                                type="button"
                                data-row-link
                                data-bone="text"
                                onClick={() => props.onClick?.(row)}
                                class="text-left font-[inherit] cursor-pointer after:absolute after:inset-0 focus-visible:outline-none"
                              >
                                {column.cell(row)}
                              </button>
                            }
                          >
                            {(href) => (
                              <a
                                href={relative(href()(row))}
                                data-row-link
                                data-bone="text"
                                class="after:absolute after:inset-0 focus-visible:outline-none"
                              >
                                {column.cell(row)}
                              </a>
                            )}
                          </Show>
                        </Show>
                      </Cell>
                    );
                  }}
                </For>
              </tr>
            )}
          </For>
          <For each={padding()}>
            {() => (
              <tr aria-hidden="true">
                <td
                  colspan={props.columns.length}
                  class={["h-11 py-3 align-middle", tableClass.inset]}
                />
              </tr>
            )}
          </For>
        </tbody>
        <Show when={footed()}>
          {/* ruled off above, and medium, as a total is */}
          <tfoot>
            <tr>
              <For each={props.columns}>
                {(column) => (
                  <td
                    class={[
                      "h-11 py-3 align-middle whitespace-nowrap font-medium border-t border-fl-border",
                      tableClass.inset,
                      column.align === "end" && "text-right",
                      column.class,
                    ]}
                  >
                    {column.footer}
                  </td>
                )}
              </For>
            </tr>
          </tfoot>
        </Show>
      </table>
    </ScrollArea>
  );
}

// how many columns a TableEmpty spans
const Columns = createContext<() => number>(() => 1);

// in place of its rows when there are none, as a ListEmpty is, e.g. why, and a Button that adds
// the first
function TableEmpty(props: {
  /**
   * Why it's empty.
   * @default "Nothing to show."
   */
  children?: JSX.Element;
}) {
  const words = useLocale(),
    columns = useContext(Columns);
  return (
    <tr>
      <td colspan={columns()} class={emptyClass}>
        {props.children ?? <p class={emptyTextClass}>{words.nothingToShow}</p>}
      </td>
    </tr>
  );
}

// a column's heading: sorts by it, or flips the order, or puts them back in their own
function SortButton(props: { label: string; dir?: 1 | -1; onClick: () => void; class?: Class }) {
  const words = useLocale();
  return (
    <button
      type="button"
      aria-label={words.sortBy(props.label, props.dir && orders[props.dir])}
      onClick={props.onClick}
      class={[
        "relative flex items-center gap-1 text-left font-medium hover:text-fl-fg cursor-pointer",
        // a larger area to press
        "after:absolute after:-inset-2",
        props.class,
      ]}
    >
      <span data-bone="text">{props.label}</span>
      {/* kept while unsorted, but hidden, so sorting doesn't shift the heading */}
      <Show
        when={props.dir === -1}
        fallback={
          <ArrowUpIcon aria-hidden="true" class={props.dir ? "size-3" : "size-3 invisible"} />
        }
      >
        <ArrowDownIcon aria-hidden="true" class="size-3" />
      </Show>
    </button>
  );
}

export { keyOf, nextSort, SortButton, TableEmpty, type Column, type Sort };
