import type { Doc } from "../client/docs";

export default {
  group: "Layout",
  description: "Rows of values under labelled columns.",
  imports: 'import { Table, type Column } from "@dragonwocky/float";',
  design: [
    "Its header sticks as it scrolls.",
    "Hovered rows are highlighted.",
    "It scrolls sideways rather than squeezing columns.",
    "Cells start at the top, so a row with more in one cell doesn't centre the rest.",
  ],
  props: [
    {
      name: "columns",
      type: "Column<T>[]",
      description:
        "`{ label, key?, cell(row), header?, class?, sort? }`; `key` names it in a `Sort` in place of its label, `header` makes a column name its rows, `class` is on its cells, and `sort(a, b)` makes its heading a button that sorts the rows by it: ascending, descending, then back to their own order. `sort: true` makes it a button for `setSort` to sort by.",
    },
    { name: "rows", type: "T[]", description: "The data." },
    {
      name: "sort, setSort",
      type: "Sort, (sort?: Sort) => void",
      description:
        "`{ by, dir }`: the column's key or label, and 1 or -1, so hiding columns doesn't move it. Given, the rows come sorted, e.g. by a server sorting every page, and the headings only say which way.",
    },
    {
      name: "empty",
      type: "string",
      default: '"Nothing to show."',
      description: "Shown when there are no rows.",
    },
    { name: "class", type: "Class", description: "e.g. a max height, so the header sticks." },
  ],
  semantics: [
    'A `<table>` with `<th scope="col">` headings and `<th scope="row">` row headers.',
    "Focusable, so it scrolls with the keyboard.",
    "A sorted column has `aria-sort`, and its button's name says which way.",
  ],
  dos: [
    "Put it in a section whose heading says what it shows, as it has no caption.",
    "Use it to compare values across rows; use a List for things to open.",
    "Sort every page, with `setSort`, when it shows one page of many: `sort(a, b)` sorts only the rows it has.",
  ],
} satisfies Doc;
