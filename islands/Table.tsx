import type { JSX } from "@solidjs/web";
import { createUniqueId, For, Show } from "solid-js";

import type { Class } from "../types";
import { surfaceClass } from "./Surface";

type Column<T> = {
  label: string;
  cell: (row: T) => JSX.Element;
  // names its row, e.g. the first column of names
  header?: boolean;
  // e.g. a width, or font-mono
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
      class={[
        surfaceClass({}),
        "overflow-auto scrollbar-thin focus-visible:-outline-offset-2",
        props.class,
      ]}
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
                    "px-4 py-2.5 border-b border-sp-border text-xs font-medium text-sp-muted whitespace-nowrap",
                    column.class,
                  ]}
                >
                  <span data-bone="text">{column.label}</span>
                </th>
              )}
            </For>
          </tr>
        </thead>
        <tbody class="[&>tr:not(:last-child)>*]:border-b [&>tr>*]:border-sp-border">
          <For
            each={props.rows}
            fallback={
              <tr>
                <td colspan={props.columns.length} class="px-4 py-6 text-center text-sp-muted">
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
                        <td class={["px-4 py-2.5 align-top", column.class]}>
                          <span data-bone="text">{column.cell(row)}</span>
                        </td>
                      }
                    >
                      <th scope="row" class={["px-4 py-2.5 align-top font-medium", column.class]}>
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
