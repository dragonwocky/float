import type { ParentProps } from "solid-js";

import type { Class } from "../types";

// the app's frame, in the page's colours: the Sidebar beside the Page, or above it on narrow windows
export default function Shell(props: ParentProps<{ class?: Class }>) {
  return (
    <div class={["flex max-md:flex-col w-full h-full bg-sp-canvas text-sp-fg", props.class]}>
      {props.children}
    </div>
  );
}
