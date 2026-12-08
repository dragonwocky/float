import type { Doc } from "../client/docs";

export default {
  group: "Layout",
  description: "A card of rows, divided by lines.",
  imports: 'import { List, Empty, Row } from "@dragonwocky/sparks";',
  design: [
    "Rows are 44px tall, with corners concentric with the list's.",
    "Too narrow for its rows, it scrolls sideways rather than squashing them.",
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
  semantics: [
    'A `<ul role="list">`, read as a list without bullets; each Row is an `<li>` around an `<a>`, `<button>` or `<div>`.',
  ],
} satisfies Doc;
