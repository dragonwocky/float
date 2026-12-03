import type { JSX } from "@solidjs/web";
import type { ParentProps } from "solid-js";

import type { Class } from "../types";

export default function Label(
  props: ParentProps<{
    for: JSX.LabelHTMLAttributes<HTMLLabelElement>["for"];
    class?: Class;
  }>,
) {
  return (
    <label for={props.for} class={["block text-xs font-medium text-sp-muted mb-2.5", props.class]}>
      <span data-bone="text">{props.children}</span>
    </label>
  );
}
