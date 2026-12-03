import type { ParentProps } from "solid-js";

import type { Class } from "../types";

export default function Heading(props: ParentProps<{ class?: Class }>) {
  return (
    <h1 class={["font-display font-semibold text-2xl wrap-anywhere", props.class]}>
      {props.children}
    </h1>
  );
}
