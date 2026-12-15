import type { Doc } from "../client/docs";

export default {
  group: "Layout",
  description: "A card of rows, divided by lines.",
  summary:
    "Use it for things to open or act on, e.g. projects or members, one Row each; use a Table to compare values across rows.",
  imports: 'import { List, Empty, Row } from "@dragonwocky/float";',
  props: [
    {
      name: "children",
      type: "JSX.Element",
      description: "Rows, or an `Empty` saying why there are none.",
    },
    { name: "class", type: "Class", description: "For size and position." },
    {
      name: "Row",
      type: "{ href?, onClick?, icon?, meta?, children, class? }",
      description:
        "A row: a link with `href`, a button with `onClick`, or neither. `icon` goes before its text, which is truncated to a line, and `meta` after it, e.g. a Badge or a date.",
    },
    {
      name: "Empty",
      type: "{ children }",
      description: "Stands in for its rows when there are none.",
    },
  ],
} satisfies Doc;
