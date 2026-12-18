import type { JSX } from "@solidjs/web";
import { onSettled, type ParentProps } from "solid-js";

import { duration } from "../motion";
import { toggleScheme } from "../scheme";
import { isShortcut } from "../shortcuts";
import type { Class } from "../types";
import "../viewport";

const onKeydown = (event: KeyboardEvent) => {
  if (!isShortcut(event, "l", { mod: true, shift: true })) return;
  event.preventDefault();
  toggleScheme();
};

// the app's frame; imports the scheme, so the chosen one applies before anything's drawn
export default function Shell(
  props: ParentProps<{
    /**
     * The Sidebar, then the Page, with anything rendered once, e.g. the Toaster and the app's
     * search, a Modal.
     */
    children?: JSX.Element;
    /** For size and position. */
    class?: Class;
  }>,
) {
  onSettled(() => {
    addEventListener("keydown", onKeydown);
    return () => removeEventListener("keydown", onKeydown);
  });
  return (
    <div
      class={[
        "flex max-md:flex-col w-full h-full bg-fl-canvas bg-(image:--fl-grain) text-fl-fg",
        props.class,
      ]}
    >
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

  const timing = (ms: number) =>
      ({ duration: duration(ms), easing: "ease-in-out", fill: "forwards" }) as const,
    unLoad = async () => {
      await width?.finished.then(() => width?.cancel()).catch(() => {});
      await opacity?.finished.then(() => opacity?.cancel()).catch(() => {});
    },
    // across the window, then faded out
    onLoad = async () => {
      await unLoad();
      width = $loader?.animate({ width: ["0%", "100%"] }, timing(200)) ?? null;
      width?.finished.then(() => {
        opacity =
          $loader?.animate({ opacity: [1, 0], width: ["100%", "100%"] }, timing(250)) ?? null;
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
      class="fixed z-100 w-0 h-0.5 inset-0 bg-fl-accent"
    />
  );
}
