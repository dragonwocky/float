import type { Doc } from "../client/docs";

export default {
  group: "Shell",
  description: "A Modal opened by a shortcut from anywhere in the app, e.g. its search.",
  summary:
    "Use one for each thing a shortcut opens, e.g. a Palette to search the app, or a form to add an issue; any number, each with its own `shortcut`. Open it from a visible control too, e.g. a Search item in the Sidebar, by giving it `open` and `setOpen`, and show its shortcut there. What's in it is drawn anew each time it opens, and a Palette in it closes it once one of its items is run.",
  imports: 'import { Command } from "@dragonwocky/float";',
  props: [
    {
      name: "label",
      type: "string",
      description: 'What it\'s announced as, e.g. "Search" or "New issue".',
    },
    {
      name: "shortcut",
      type: "string[]",
      description:
        'Opens or closes it, as Kbd shows the keys, e.g. `[mod, "K"]` or `[mod, "⇧", "P"]`.',
    },
    {
      name: "open",
      type: "boolean",
      description:
        "Given with `setOpen`, it's opened and closed by your code too, e.g. by a Search item in the Sidebar; otherwise by its shortcut alone.",
    },
    {
      name: "setOpen",
      type: "(open: boolean) => void",
      description: "Called as its shortcut, Escape or a Palette in it opens or closes it.",
    },
    {
      name: "onOpen",
      type: "() => void",
      description: "Called when it opens, e.g. to load what's searched.",
    },
    {
      name: "children",
      type: "JSX.Element",
      description: "Anything: a Palette, which it focuses as it opens, or e.g. a Form.",
    },
    { name: "class", type: "Class", description: "On its panel." },
  ],
} satisfies Doc;
