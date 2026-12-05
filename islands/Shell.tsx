import { isShortcut } from "psyche";
import { onSettled, type ParentProps } from "solid-js";

import { toggleScheme } from "../theme";
import type { Class } from "../types";

const onKeydown = (event: KeyboardEvent) => {
  if (!isShortcut(event, "l", { mod: true, shift: true })) return;
  event.preventDefault();
  toggleScheme();
};

// the app's frame, in the page's colours: the Sidebar beside the Page, or above it on narrow
// windows. it applies the colour scheme chosen, by importing the theme, and toggles it with ⇧⌘L
export default function Shell(props: ParentProps<{ class?: Class }>) {
  onSettled(() => {
    addEventListener("keydown", onKeydown);
    return () => removeEventListener("keydown", onKeydown);
  });
  return (
    <div class={["flex max-md:flex-col w-full h-full bg-sp-canvas text-sp-fg", props.class]}>
      {props.children}
    </div>
  );
}
