import type { Doc } from "../client/docs";

export default {
  group: "Navigation",
  description: "Finds a page or runs a command by typing, in sections, wherever it's placed.",
  summary:
    "Use it in a page for what's found by typing, e.g. a help centre's topics; put it in a Modal for the app's own, opened by its `shortcut` from anywhere, which it focuses as it opens and closes once one's run. Each item's `group` is a section, under its name, in the order it first appears.",
  imports: 'import { Palette, type PaletteItem } from "@dragonwocky/float";',
} satisfies Doc;
