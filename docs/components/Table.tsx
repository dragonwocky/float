import type { Doc } from "../src/docs";

export default {
  group: "Content",
  description: "Rows of values under labelled columns.",
  imports: 'import Table, { type Column } from "sparks/Table";',
  enforces: [
    "Its header sticks as it scrolls, with a border on the edge it sticks over.",
    "Labels are 12px and muted; values are 14px.",
    "It scrolls sideways rather than squeezing columns.",
  ],
  props: [
    { name: "caption", type: "string", description: "What it shows." },
    {
      name: "hideCaption",
      type: "boolean",
      description: "For screen readers only, when a heading above says it.",
    },
    {
      name: "columns",
      type: "Column<T>[]",
      description:
        "`{ label, cell(row), header?, class? }`; `header` makes a column name its rows, and `class` is on its cells.",
    },
    { name: "rows", type: "T[]", description: "The data." },
    {
      name: "empty",
      type: "string",
      default: '"Nothing to show."',
      description: "Shown when there are no rows.",
    },
    { name: "class", type: "Class", description: "e.g. a max height, so the header sticks." },
  ],
  accessibility: [
    'It\'s a `<table>` with a `<caption>`, `<th scope="col">` labels and `<th scope="row">` row headers, so screen readers read each value with its labels.',
    "It's a focusable region named by its caption, so it scrolls with the keyboard.",
  ],
  dos: ["Use it to compare values across rows; use a List for things to open."],
} satisfies Doc;
