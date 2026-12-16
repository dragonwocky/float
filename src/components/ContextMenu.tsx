import type { JSX } from "@solidjs/web";
import type { ParentProps } from "solid-js";

import type { Class } from "../types";
import { createMenu } from "./Menu";

// a Menu's items, its children, opened where its trigger, e.g. a row or a card, is
// right-clicked, long-pressed, or given the context menu key or Shift+F10 while focused
export default function ContextMenu(
  props: ParentProps<{
    // what's right-clicked to open it
    trigger: JSX.Element;
    // names it, for screen readers, e.g. "Row actions"
    label: string;
    // on the trigger's wrapper, which is otherwise not drawn
    class?: Class;
  }>,
) {
  let $point: HTMLElement | undefined;
  const { anchor, list, show } = createMenu(() => props.children, {
    point: () => $point,
    get label() {
      return props.label;
    },
  });
  return (
    <>
      <div
        class={props.class ?? "contents"}
        onContextMenu={(event: MouseEvent) => {
          event.preventDefault();
          // a key opens it under what's focused, and moves focus into it, as a Menu's does
          const pointer =
              event.button === 2
              || ["mouse", "pen", "touch"].includes((event as PointerEvent).pointerType),
            from =
              document.activeElement instanceof HTMLElement ? document.activeElement : undefined,
            rect = (event.target as HTMLElement).getBoundingClientRect();
          // set here, not through a signal, so it's moved before it opens there; then
          // corrected by where it lands, as a transformed ancestor moves what's fixed in it
          const x = pointer ? event.clientX : rect.left,
            y = pointer ? event.clientY : rect.bottom,
            $at = $point!;
          $at.style.left = `${x}px`;
          $at.style.top = `${y}px`;
          const landed = $at.getBoundingClientRect();
          $at.style.left = `${2 * x - landed.left}px`;
          $at.style.top = `${2 * y - landed.top}px`;
          show(from, pointer);
        }}
      >
        {props.trigger}
      </div>
      {/* where it was clicked, which it opens beside */}
      <span
        ref={(el) => ($point = el)}
        aria-hidden="true"
        style={{ ...anchor, position: "fixed" }}
      />
      {list}
    </>
  );
}
