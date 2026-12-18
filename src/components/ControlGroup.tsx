import type { JSX } from "@solidjs/web";
import type { ParentProps } from "solid-js";

import type { Class } from "../types";

// buttons, inputs and selects joined into one, e.g. a toolbar's or a search with its scope.
// only its outer corners are rounded
export default function ControlGroup(
  props: ParentProps<{
    /** Its Buttons, Menus, Inputs or Selects; give a field `hideLabel`. */
    children?: JSX.Element;
    /** What its controls are for, e.g. "Alignment", read out as the group's name. */
    label?: string;
    /**
     * A row, or a column, e.g. a toolbar down a canvas's side.
     * @default "horizontal"
     */
    orientation?: "horizontal" | "vertical";
    /** For position. */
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
        // members are its children but tooltips, which are popovers; what's squared is each one's
        // edge, rounded-md, itself or inside it, as an Input's or a Select's is inside its Field
        // the last member is the last but popovers; not :has(~), which restyles the page on every change
        props.orientation === "vertical"
          ? [
              "flex-col",
              "[&>:not(:first-child)[class~=rounded-md]]:rounded-t-none",
              "[&>:not(:first-child)_[class~=rounded-md]]:rounded-t-none",
              "[&>:not([popover],:nth-last-child(1_of_:not([popover])))[class~=rounded-md]]:rounded-b-none",
              "[&>:not([popover],:nth-last-child(1_of_:not([popover])))_[class~=rounded-md]]:rounded-b-none",
            ]
          : [
              "[&>:not(:first-child)[class~=rounded-md]]:rounded-l-none",
              "[&>:not(:first-child)_[class~=rounded-md]]:rounded-l-none",
              "[&>:not([popover],:nth-last-child(1_of_:not([popover])))[class~=rounded-md]]:rounded-r-none",
              "[&>:not([popover],:nth-last-child(1_of_:not([popover])))_[class~=rounded-md]]:rounded-r-none",
            ],
        props.class,
      ]}
    >
      {props.children}
    </div>
  );
}
