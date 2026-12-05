import type { JSX } from "@solidjs/web";
import { createUniqueId, For, Show } from "solid-js";

import { surfaceClass, tableClass } from "../styles";
import type { Class } from "../types";

type Column<T> = {
  label: string;
  cell: (row: T) => JSX.Element;
  // names its row, e.g. the first column of names
  header?: boolean;
  // on its cells, e.g. font-mono or tabular-nums
  class?: Class;
};

// rows of values under labelled columns; scrolls in both directions under a sticky header
export default function Table<T>(props: {
  caption: string;
  // for a table whose heading already says what it is
  hideCaption?: boolean;
  columns: Column<T>[];
  rows: T[];
  // shown in place of rows, when there are none
  empty?: string;
  class?: Class;
}) {
  const id = createUniqueId();
  return (
    // a named, focusable region, so it scrolls with the keyboard
    <div
      role="region"
      aria-labelledby={id}
      tabindex="0"
      class={[surfaceClass({}), "overflow-auto focus-visible:-outline-offset-2", props.class]}
    >
      <table class="w-full border-separate border-spacing-0 text-sm text-left">
        <caption
          id={id}
          class={props.hideCaption ? "sr-only" : "px-4 pt-3 pb-2 text-left font-medium"}
        >
          {props.caption}
        </caption>
        <thead class="sticky top-0 z-1 bg-sp-raised">
          <tr>
            <For each={props.columns}>
              {(column) => (
                // a border on the edge it sticks over, as it's the same colour as the rows
                <th
                  scope="col"
                  class={[
                    "h-11 py-4 align-top border-b border-sp-border",
                    tableClass.inset,
                    tableClass.heading,
                  ]}
                >
                  <span data-bone="text">{column.label}</span>
                </th>
              )}
            </For>
          </tr>
        </thead>
        {/* a row with a line under it is as much taller, as a List's or TableEditor's is */}
        <tbody class="[&>tr:not(:last-child)>*]:border-b [&>tr:not(:last-child)>*]:h-[calc(--spacing(11)+1px)] [&>tr>*]:border-sp-border">
          <For
            each={props.rows}
            fallback={
              <tr>
                <td colspan={props.columns.length} class={tableClass.empty}>
                  {props.empty ?? "Nothing to show."}
                </td>
              </tr>
            }
          >
            {(row) => (
              <tr>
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

export { type Column };
