import type { ParentProps } from "solid-js";

import type { Class } from "../types";

// buttons, inputs and selects joined into one, e.g. a toolbar's or a search with its scope.
// only its outer corners are rounded
export default function ButtonGroup(
  props: ParentProps<{
    label?: string;
    // a row, or a column, e.g. a toolbar down a canvas's side
    orientation?: "horizontal" | "vertical";
    class?: Class;
  }>,
) {
  return (
    <div
      role="group"
      aria-label={props.label}
      aria-orientation={props.orientation === "vertical" ? "vertical" : undefined}
      class={[
        // the gap lets what's behind show between them, as a line
        "inline-flex w-fit gap-px",
        // its fields drop their edges, so they're filled as its Buttons are; an invalid one's stays red
        "[&_.border-fl-control]:border-transparent",
        // members are its children but tooltips, which are popovers; what's squared is each one's
        // edge, rounded-md, itself or inside it, as an Input's or a Select's is inside its Field
        props.orientation === "vertical"
          ? [
              "flex-col",
              "[&>:not(:first-child)[class~=rounded-md]]:rounded-t-none",
              "[&>:not(:first-child)_[class~=rounded-md]]:rounded-t-none",
              "[&>:has(~:not([popover]))[class~=rounded-md]]:rounded-b-none",
              "[&>:has(~:not([popover]))_[class~=rounded-md]]:rounded-b-none",
            ]
          : [
              "[&>:not(:first-child)[class~=rounded-md]]:rounded-l-none",
              "[&>:not(:first-child)_[class~=rounded-md]]:rounded-l-none",
              "[&>:has(~:not([popover]))[class~=rounded-md]]:rounded-r-none",
              "[&>:has(~:not([popover]))_[class~=rounded-md]]:rounded-r-none",
            ],
        props.class,
      ]}
    >
      {props.children}
    </div>
  );
}
