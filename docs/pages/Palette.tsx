import type { Doc } from "../client/docs";

export default {
  group: "Navigation",
  description: "Finds a page or runs a command by typing, in sections, wherever it's placed.",
  summary:
    "Use it in a page for what's found by typing, e.g. a help centre's topics; put it in a Modal for the app's own, opened by its `shortcut` from anywhere, which it focuses as it opens and closes once one's run. Each item's `group` is a section, under its name, in the order it first appears.",
  imports: 'import { Palette, type PaletteItem } from "@dragonwocky/float";',
  props: [
    {
      name: "search",
      type: "(query: string) => PaletteItem[]",
      description:
        "What to show for what's typed: `{ group, label, icon, href?, run?, shortcut? }`. Rank them with psyche's `rank`.",
    },
    {
      name: "label",
      type: "string",
      default: '"Search commands"',
      description: "Names its field and list, for screen readers.",
    },
    {
      name: "placeholder",
      type: "string",
      default: '"Type a command or search..."',
      description: "Shown in its field while it's empty.",
    },
    {
      name: "children",
      type: "JSX.Element",
      description:
        "A PaletteEmpty, shown when nothing matches; without one, it says there are no results.",
    },
    {
      name: "variant",
      type: '"compact"',
      description:
        "In the order found, each row ending in its group, rather than in sections under headings.",
    },
    { name: "class", type: "Class", description: "For size and position." },
  ],
} satisfies Doc;
