import { type JSX } from "@solidjs/web";
import { onSettled, type ParentProps } from "solid-js";

import { restoreScroll } from "../router";

export default function Page(
  props: ParentProps<{
    // goes back to where it was scrolled to, with the browser's history
    restore?: boolean;
    class?: JSX.ElementAttributes<HTMLElement>["class"];
  }>,
) {
  let $page: HTMLDivElement | undefined;
  onSettled(() => (props.restore && $page ? restoreScroll($page) : undefined));
  return (
    <div class="h-full rounded-lg bg-sp-canvas">
      <div
        ref={(el) => ($page = el)}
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
