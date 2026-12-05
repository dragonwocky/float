import type { Doc } from "../src/docs";

export default {
  group: "Layout",
  description: "Rows of values under labelled columns.",
  imports: 'import Table, { type Column } from "sparks/Table";',
  enforces: [
    "Its header sticks as it scrolls, set apart from the rows by its colour, with a line on the edge it sticks over.",
    "A row is highlighted while it's hovered.",
    "Labels are 12px and muted; values are 14px.",
    "It scrolls sideways rather than squeezing columns.",
  ],
  props: [
    {
      name: "columns",
      type: "Column<T>[]",
      description:
        "`{ label, cell(row), header?, class?, sort? }`; `header` makes a column name its rows, `class` is on its cells, and `sort(a, b)` makes its heading a button that sorts the rows by it: ascending, descending, then back to their own order.",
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
    'It\'s a `<table>` with `<th scope="col">` labels and `<th scope="row">` row headers, so screen readers read each value with its labels.',
    "It has no caption: put it in a section whose heading says what it shows.",
    "It's focusable, so it scrolls with the keyboard.",
    "A sorted column's heading has `aria-sort`, and its button's name says which way.",
  ],
  dos: ["Use it to compare values across rows; use a List for things to open."],
} satisfies Doc;
