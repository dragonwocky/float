import type { ParentProps } from "solid-js";

import type { Class } from "../types";

// buttons joined into one, e.g. a toolbar's. only its outer corners are rounded: of its buttons
// and links, as a Button's tooltip is beside it
export default function ButtonGroup(props: ParentProps<{ label?: string; class?: Class }>) {
  return (
    <div
      role="group"
      aria-label={props.label}
      class={[
        // the gap lets what's behind show between them, as a line
        "inline-flex w-fit gap-px",
        "[&>:is(button,a):not(:first-child)]:rounded-l-none",
        "[&>:is(button,a):has(~:is(button,a))]:rounded-r-none",
        props.class,
      ]}
    >
      {props.children}
    </div>
  );
}
