import type { ParentProps } from "solid-js";

import type { Class } from "../types";

export default function Subheading(props: ParentProps<{ class?: Class }>) {
  return <h2 class={["text-base font-semibold mb-4", props.class]}>{props.children}</h2>;
}
