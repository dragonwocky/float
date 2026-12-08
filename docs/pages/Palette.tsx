import type { Doc } from "../client/docs";

export default {
  group: "Shell",
  description: "Finds a page or runs a command by typing, opened with ⌘K or Ctrl K.",
  imports: 'import { Palette, setPalette, type Command } from "@dragonwocky/sparks";',
  design: ["Results update as you type, grouped, with each command's shortcut."],
  props: [
    {
      name: "search",
      type: "(query: string) => Command[]",
      description:
        "What to show for what's typed: `{ group, label, icon, href?, run?, shortcut? }`. Rank them with psyche's `rank`.",
    },
    {
      name: "onOpen",
      type: "() => void",
      description: "Called when it opens, e.g. to load what's searched.",
    },
    { name: "class", type: "Class", description: "On its panel." },
    {
      name: "setPalette",
      type: "(open: boolean) => void",
      description:
        "Opens it from your own code with `setPalette(true)`, as ⌘K does from the keyboard, e.g. from a Search item in the Sidebar; closes it with `setPalette(false)`, e.g. once something run from it has finished. A function rather than a prop, as an app has one.",
    },
  ],
  semantics: [
    "A combobox in a Modal: focus stays in the field, Arrow up and down move through the results, Enter runs one, and Escape closes it.",
  ],
  dos: [
    "Open it from a visible control too, e.g. a Search link in the Sidebar calling `setPalette(true)`.",
  ],
} satisfies Doc;
