import type { JSX } from "@solidjs/web";
import type { ParentProps } from "solid-js";

export default function Label(
  props: ParentProps<{
    for: JSX.LabelHTMLAttributes<HTMLLabelElement>["for"];
    class?: JSX.ElementAttributes<HTMLElement>["class"];
  }>,
) {
  return (
    <label for={props.for} class={["block text-xs font-medium text-sp-muted mb-2.5", props.class]}>
      {props.children}
    </label>
  );
}
