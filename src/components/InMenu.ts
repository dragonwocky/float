import type { JSX } from "@solidjs/web";
import { createContext } from "solid-js";

import type { createMenu } from "./Menu";

// a Menu around a Button: what makes it the menu's trigger, and where the menu opens beside
const InMenu = createContext<
  (ReturnType<typeof createMenu>["trigger"] & { style: JSX.CSSProperties }) | null
>(null);

// a Button among a Menu's items: drawn as one, and closes it once clicked
const InMenuList = createContext<{ close: () => void; role?: "menuitem" } | null>(null);

export default InMenu;
export { InMenuList };
