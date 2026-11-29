import type { JSX } from "@solidjs/web";
import type { ParentProps } from "solid-js";

export default function Subheading(
  props: ParentProps<{ class?: JSX.ElementAttributes<HTMLElement>["class"] }>,
) {
  return <h2 class={["text-base font-semibold mb-4", props.class]}>{props.children}</h2>;
}
