import { type JSX } from "@solidjs/web";
import { type ParentProps } from "solid-js";

export default function Page(
  props: ParentProps<{ class?: JSX.ElementAttributes<HTMLElement>["class"] }>,
) {
  return (
    <div class="h-full rounded-lg bg-sp-canvas">
      <div
        class={[
          "@container relative h-full scrollbar-thin overflow-auto rounded-lg border bg-sp-surface border-sp-border",
          props.class,
        ]}
      >
        {props.children}
      </div>
    </div>
  );
}
