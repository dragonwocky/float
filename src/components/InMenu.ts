import type { JSX } from "@solidjs/web";
import { createContext } from "solid-js";

import type { createMenu } from "./Menu";

// a Menu or a Popover around a Button: what makes it the trigger, and where it opens beside
const InMenu = createContext<
  | (Omit<
      ReturnType<typeof createMenu>["trigger"],
      "id" | "aria-haspopup" | "onPointerDown" | "onKeyDown"
    >
      & Partial<
        Pick<ReturnType<typeof createMenu>["trigger"], "id" | "onPointerDown" | "onKeyDown">
      > & { "aria-haspopup": "menu" | "dialog"; style: JSX.CSSProperties })
  | null
>(null);

// a Button among a Menu's items: drawn as one, and closes it once clicked
const InMenuList = createContext<{
  close: () => void;
  role?: "menuitem";
  orientation?: "vertical" | "horizontal";
} | null>(null);

// what a Menu's or a ContextMenu's parts open and draw
const MenuContext = createContext<ReturnType<typeof createMenu> | null>(null);

export default InMenu;
export { InMenuList, MenuContext };
