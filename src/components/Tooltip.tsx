import type { JSX } from "@solidjs/web";
import { Show, type ParentProps } from "solid-js";

import { surfaceClass } from "../styles";
import type { Class } from "../types";
import { KbdGroup } from "./Kbd";

declare module "@solidjs/web" {
  namespace JSX {
    // oxlint-disable-next-line no-unused-vars -- merging needs the original type parameter
    interface ButtonHTMLAttributes<T> {
      interestfor?: string;
    }
    // oxlint-disable-next-line no-unused-vars -- merging needs the original type parameter
    interface AnchorHTMLAttributes<T> {
      interestfor?: string;
    }
  }
}

// the polyfill, only where interestfor is missing
if (!("interestForElement" in HTMLButtonElement.prototype))
  // @ts-expect-error -- untyped, and only imported for what it does
  void import("interestfor");

// opens on hover, focus or long-press of the <button> or <a> whose interestfor is this id, or on
// hover of anything spread with hint(id)
export default function Tooltip(
  props: ParentProps<{
    /** A few words. */
    children?: JSX.Element;
    /** Matches its trigger's `interestfor`. Use `createUniqueId()`. */
    id: string;
    /**
     * Which side of its trigger it opens on, flipping to the other where there's no room; `none` to
     * place it with `class`.
     * @default "bottom"
     */
    side?: "top" | "bottom" | "left" | "right" | "none";
    /** Keys shown after its text. */
    shortcut?: string[];
    /** For position, with `side="none"`. */
    class?: Class;
  }>,
) {
  return (
    <div
      popover="hint"
      id={props.id}
      class={[
        // the trigger is the implicit anchor; the margin keeps it from the window's edges; wrapped
        // past 240px, so a long one stays on a narrow screen
        "inset-auto m-2 w-max max-w-60 overflow-visible text-pretty open:animate-fade-in",
        // open: only, so closed popovers keep the browser's display: none, and aren't
        // positioned again each time the page's layout changes
        {
          top: "mb-1.5 open:[position-area:block-start] open:[position-try-fallbacks:flip-block]",
          bottom: "mt-1.5 open:[position-area:block-end] open:[position-try-fallbacks:flip-block]",
          // a Sidebar item's is clear of the bar's edge, a step beyond its own padding
          right: "ml-5 open:[position-area:inline-end] open:[position-try-fallbacks:flip-inline]",
          left: "mr-1.5 open:[position-area:inline-start] open:[position-try-fallbacks:flip-inline]",
          none: "",
        }[props.side ?? "bottom"],
        props.shortcut && "pr-1",
        surfaceClass({ overlay: true }),
        // its own font, whatever its trigger's is, e.g. in a field of code
        "open:flex items-center gap-2 px-2 py-1 font-sans text-xs font-medium text-fl-fg",
        // not over what its trigger opened, e.g. a Menu
        "[[aria-expanded=true]+&]:hidden!",
        props.class,
      ]}
    >
      {props.children}
      <Show when={props.shortcut}>{(keys) => <KbdGroup keys={keys()} />}</Show>
    </div>
  );
}

// interestfor is only for buttons and links: for anything else, e.g. an icon inside a link, it opens
// on hover after the same delays. its label is its accessible name, as it can't take focus
const hint = (id: string) => {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const after = (ms: number, then: (tip: HTMLElement) => void) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const tip = document.getElementById(id);
      if (tip) then(tip);
    }, ms);
  };
  return {
    onPointerEnter: (event: PointerEvent) => {
      const source = event.currentTarget as HTMLElement;
      after(400, (tip) => {
        if (tip.matches(":popover-open")) return;
        tip.showPopover({ source });
        // kept open while it's hovered, so the pointer can move onto it, e.g. to read it zoomed in
        tip.onpointerenter = () => clearTimeout(timer);
        tip.onpointerleave = () => after(100, (tip) => tip.hidePopover());
      });
    },
    onPointerLeave: () => after(100, (tip) => tip.hidePopover()),
  };
};

export { hint };
