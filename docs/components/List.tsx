import type { Doc } from "../src/docs";

export default {
  group: "Layout",
  description: "A card of rows, divided by lines.",
  imports: 'import List, { Empty, Row } from "sparks/List";',
  enforces: [
    "Rows' corners are concentric with the list's.",
    "A row's meta moves under its text when there isn't room for both.",
  ],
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
  accessibility: [
    "It's a `<ul>` with `role=\"list\"`, so it's read as a list even without bullets.",
    "Each `Row` is an `<li>` around an `<a>`, `<button>` or `<div>`, so a row's action is reached with Tab.",
    "A `Row` is 44px tall, over the minimum target.",
  ],
} satisfies Doc;
