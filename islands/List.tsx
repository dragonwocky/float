import type { JSX } from "@solidjs/web";
import type { ParentProps } from "solid-js";

export default function List(
  props: ParentProps<{ class?: JSX.ElementAttributes<HTMLElement>["class"] }>,
) {
  return (
    <ul
      role="list"
      class={[
        "rounded-lg border border-sp-border bg-sp-raised divide-y divide-sp-border overflow-hidden",
        props.class,
      ]}
    >
      {props.children}
    </ul>
  );
}

// stands in for its rows when there are none
function Empty(props: ParentProps) {
  return <li class="px-4 py-6 text-center text-sm text-sp-muted">{props.children}</li>;
}

export { Empty };
