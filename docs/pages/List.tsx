import type { Doc } from "../client/docs";

export default {
  group: "Lists and tables",
  description: "A card of rows, divided by lines.",
  summary:
    "Use it for things to open or act on, e.g. projects or members, one ListRow each; use a Table to compare values across rows.",
  imports: 'import { List } from "@dragonwocky/float";',
  props: [
    {
      name: "children",
      type: "JSX.Element",
      description: "ListRows, or a ListEmpty saying why there are none.",
    },
    { name: "class", type: "Class", description: "For size and position." },
  ],
} satisfies Doc;
