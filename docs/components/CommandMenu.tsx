import type { Doc } from "../src/docs";

export default {
  group: "Navigation",
  description: "Finds a page or runs a command by typing, opened with ⌘K or Ctrl K.",
  imports: 'import CommandMenu, { setCommandMenu, type Command } from "sparks/CommandMenu";',
  enforces: ["Its results update as you type, grouped, with each command's shortcut."],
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
  ],
  accessibility: [
    "It's a combobox in a Modal: focus stays in the field, and Arrow up and down move through the results, which scroll to keep the active one in view.",
    "Enter runs the active result, and Escape closes it.",
    "Open it from a visible control too, e.g. a Search link in the Sidebar calling `setCommandMenu(true)`.",
  ],
} satisfies Doc;
