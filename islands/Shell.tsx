import { isShortcut } from "psyche";
import { onSettled, type ParentProps } from "solid-js";

import { duration } from "../router";
import { toggleScheme } from "../theme";
import type { Class } from "../types";

const onKeydown = (event: KeyboardEvent) => {
  if (!isShortcut(event, "l", { mod: true, shift: true })) return;
  event.preventDefault();
  toggleScheme();
};

// the app's frame, in the page's colours: the Sidebar beside the Page, or above it on narrow
// windows, under a bar that runs as the page changes. it applies the colour scheme chosen, by
// importing the theme, and toggles it with ⇧⌘L
export default function Shell(props: ParentProps<{ class?: Class }>) {
  onSettled(() => {
    addEventListener("keydown", onKeydown);
    return () => removeEventListener("keydown", onKeydown);
  });
  return (
    <div class={["flex max-md:flex-col w-full h-full bg-sp-canvas text-sp-fg", props.class]}>
      <Loader />
      {props.children}
    </div>
  );
}

// a bar across the top of the window, run each time the page changes
function Loader() {
  let $loader: HTMLDivElement | undefined,
    width: Animation | null = null,
    opacity: Animation | null = null;

  const unLoad = async () => {
      await width?.finished.then(() => width?.cancel()).catch(() => {});
      await opacity?.finished.then(() => opacity?.cancel()).catch(() => {});
    },
    onLoad = async () => {
      await unLoad();
      width =
        $loader?.animate([{ width: "0%" }, { width: "100%" }], {
          duration: duration(200),
          easing: "ease-in-out",
          fill: "forwards",
        }) ?? null;
      width?.finished.then(async () => {
        opacity =
          $loader?.animate(
            [
              { opacity: 1, width: "100%" },
              { opacity: 0, width: "100%" },
            ],
            {
              duration: duration(250),
              easing: "ease-in-out",
              fill: "forwards",
            },
          ) ?? null;
      });
    };

  onSettled(() => {
    addEventListener("popstate", onLoad);
    return () => removeEventListener("popstate", onLoad);
  });

  return (
    // decorative: pages announce themselves with their title and loading states
    <div
      ref={(el) => ($loader = el)}
      aria-hidden="true"
      class="fixed z-100 w-0 h-0.5 inset-0 bg-sp-accent"
    />
  );
}
