import type { Doc } from "../client/docs";

export default {
  group: "Shell",
  description: "A Modal around a Palette, opened by a shortcut from anywhere in the app.",
  summary:
    "Use it once, in the Shell, to find a page or run a command by typing. Open it from a visible control too, e.g. a Search link in the Sidebar calling `setCommand(true)`, and show its shortcut there.",
  imports: 'import { Command, Palette, setCommand } from "@dragonwocky/float";',
  props: [
    {
      name: "children",
      type: "JSX.Element",
      description: "A Palette, which it focuses as it opens, and closes on once one's run.",
    },
    {
      name: "shortcut",
      type: "string[]",
      default: '[mod, "K"]',
      description: 'Opens or closes it, as Kbd shows the keys, e.g. `[mod, "⇧", "P"]`.',
    },
    {
      name: "onOpen",
      type: "() => void",
      description: "Called when it opens, e.g. to load what's searched.",
    },
    {
      name: "label",
      type: "string",
      default: '"Command menu"',
      description: "What it's announced as.",
    },
    { name: "class", type: "Class", description: "On its panel." },
    {
      name: "setCommand",
      type: "(open: boolean) => void",
      description:
        "Opens it from your own code with `setCommand(true)`, e.g. from a Search item in the Sidebar; closes it with `setCommand(false)`, e.g. once something run from it has finished. A function rather than a prop, as an app has one.",
    },
  ],
} satisfies Doc;
