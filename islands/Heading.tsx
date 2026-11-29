import type { JSX } from "@solidjs/web";
import type { ParentProps } from "solid-js";

export default function Heading(
  props: ParentProps<{ class?: JSX.ElementAttributes<HTMLElement>["class"] }>,
) {
  return (
    <h1 class={["font-display font-semibold text-2xl wrap-anywhere", props.class]}>
      {props.children}
    </h1>
  );
}
