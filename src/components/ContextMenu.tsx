import type { JSX } from "@solidjs/web";
import { createContext, useContext, type ParentProps } from "solid-js";

import { pointerAt } from "../pointer";
import type { Class } from "../types";
import { MenuContext } from "./InMenu";
import { createMenu, MenuItems } from "./Menu";

// where a ContextMenu opens, and what opens it there
const ContextMenuPoint = createContext<{ open: (event: MouseEvent) => void } | null>(null);

// its ContextMenuTrigger and ContextMenuItems, its children: a Menu's items, opened where the
// trigger, e.g. a row or a card, is right-clicked, long-pressed, or given the context menu key or
// Shift+F10 while focused
export default function ContextMenu(props: {
  /** Its ContextMenuTrigger, then its ContextMenuItems. */
  children?: JSX.Element;
}) {
  let $point: HTMLElement | undefined;
  const menu = createMenu({ point: () => $point }),
    open = (event: MouseEvent) => {
      event.preventDefault();
      // a key opens it under what's focused, and moves focus into it, as a Menu's does
      const pointer = pointerAt(event),
        from = document.activeElement instanceof HTMLElement ? document.activeElement : undefined,
        rect = (event.target as HTMLElement).getBoundingClientRect();
      // set here, not through a signal, so it's moved before it opens there; then
      // corrected by where it lands, as a transformed ancestor moves what's fixed in it
      const x = pointer ? pointer.x : rect.left + 4,
        // around what's focused, so it's clear of it above or below, as its corner goes over a point
        y = pointer ? pointer.y : rect.top - 8,
        $at = $point!;
      $at.style.left = `${x}px`;
      $at.style.top = `${y}px`;
      $at.style.height = pointer ? "0" : `${rect.height + 16}px`;
      const landed = $at.getBoundingClientRect();
      $at.style.left = `${2 * x - landed.left}px`;
      $at.style.top = `${2 * y - landed.top}px`;
      menu.show(from, !!pointer);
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
    /** What's right-clicked, e.g. a row. */
    children?: JSX.Element;
    /** On its wrapper, which otherwise isn't drawn. */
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
    /** Its items, as a MenuItems': Buttons, Separators, MenuGroups and submenus. */
    children?: JSX.Element;
    /** Names it, for screen readers, e.g. "File". */
    label: string;
    /**
     * A column, or a row, e.g. a toolbar's toggles, moved through with the left and right arrow
     * keys. In a row, an icon's item is square, a ticked one is filled rather than ticked, its
     * shortcut is in its tooltip, a Separator runs up and down, and a submenu opens below its item.
     * @default "vertical"
     */
    orientation?: "vertical" | "horizontal";
  }>,
) {
  return (
    <MenuItems label={props.label} orientation={props.orientation}>
      {props.children}
    </MenuItems>
  );
}

// opens the ContextMenu it's in from an event of your own, e.g. on what an editor draws, which
// can't be wrapped in a ContextMenuTrigger
const useContextMenu = () => {
  const point = useContext(ContextMenuPoint);
  if (!point) throw new Error("useContextMenu goes in a ContextMenu");
  return point.open;
};

export { ContextMenuItems, ContextMenuTrigger, useContextMenu };
