import { createContext, useContext, type ParentProps } from "solid-js";

import type { Class } from "../types";
import { MenuContext } from "./InMenu";
import { createMenu, MenuItems } from "./Menu";

// where a ContextMenu opens, and what opens it there
const ContextMenuPoint = createContext<{ open: (event: MouseEvent) => void } | null>(null);

// its ContextMenuTrigger and ContextMenuItems, its children: a Menu's items, opened where the
// trigger, e.g. a row or a card, is right-clicked, long-pressed, or given the context menu key or
// Shift+F10 while focused
export default function ContextMenu(props: ParentProps) {
  let $point: HTMLElement | undefined;
  const menu = createMenu({ point: () => $point }),
    open = (event: MouseEvent) => {
      event.preventDefault();
      // a key opens it under what's focused, and moves focus into it, as a Menu's does
      const pointer =
          event.button === 2
          || ["mouse", "pen", "touch"].includes((event as PointerEvent).pointerType),
        from = document.activeElement instanceof HTMLElement ? document.activeElement : undefined,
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
      menu.show(from, pointer);
    };
  return (
    <MenuContext value={menu}>
      <ContextMenuPoint value={{ open }}>{props.children}</ContextMenuPoint>
      {/* where it was clicked, which it opens beside */}
      <span
        ref={(el) => ($point = el)}
        aria-hidden="true"
        style={{ ...menu.anchor, position: "fixed" }}
      />
    </MenuContext>
  );
}

// what's right-clicked to open its ContextMenu, e.g. a row or a card
function ContextMenuTrigger(
  props: ParentProps<{
    // on its wrapper, which is otherwise not drawn
    class?: Class;
  }>,
) {
  const point = useContext(ContextMenuPoint);
  if (!point) throw new Error("ContextMenuTrigger goes in a ContextMenu");
  return (
    <div class={props.class ?? "contents"} onContextMenu={point.open}>
      {props.children}
    </div>
  );
}

// a ContextMenu's items, as a Menu's are, named by its label, as there's no button's text to
function ContextMenuItems(
  props: ParentProps<{
    // e.g. "Row actions"
    label: string;
    // a column, or a row, as a Menu's
    orientation?: "vertical" | "horizontal";
  }>,
) {
  return (
    <MenuItems label={props.label} orientation={props.orientation}>
      {props.children}
    </MenuItems>
  );
}

export { ContextMenuItems, ContextMenuTrigger };
