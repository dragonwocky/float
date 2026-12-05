import { onSettled, type ParentProps } from "solid-js";

import { restoreScroll } from "../router";
import type { Class } from "../types";

// the page's main content, which scrolls on its own
export default function Page(
  props: ParentProps<{
    // goes back to where it was scrolled to, with the browser's history
    restore?: boolean;
    // what's in it fills it to its edges, unpadded, e.g. a map; reactive, so a route can set it
    fill?: boolean;
    class?: Class;
  }>,
) {
  let $page: HTMLElement | undefined;
  onSettled(() => (props.restore && $page ? restoreScroll($page) : undefined));
  return (
    // beside the Sidebar, or under its bar on narrow windows
    <div class="grow min-w-0 min-h-0 m-2 max-md:mt-0 rounded-lg bg-sp-canvas">
      <main
        ref={(el) => ($page = el)}
        class={[
          "@container relative h-full overflow-auto rounded-lg border bg-sp-surface border-sp-border",
          !props.fill && "px-4 py-6 sm:px-10 sm:py-8",
          props.class,
        ]}
      >
        {props.children}
      </main>
    </div>
  );
}
