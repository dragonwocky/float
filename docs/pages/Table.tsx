import type { Doc } from "../client/docs";

export default {
  group: "Lists and tables",
  description: "Rows of values under labelled columns.",
  summary:
    "Use it to compare values across rows; use a List for things to open. Put it in a section whose heading says what it shows, and give it a `caption` for more, e.g. how many rows of how many it shows. When it shows one page of many, sort every page with `setSort`, as `sort(a, b)` sorts only the rows it has.",
  imports: 'import { Table, type Column } from "@dragonwocky/float";',
  props: [
    {
      name: "columns",
      type: "Column<T>[]",
      description:
        '`{ label, key?, cell(row), header?, class?, align?, heading?, footer?, sort? }`; `key` names it in a `Sort` in place of its label, `header` makes a column name its rows, `class` is on its cells, `align: "end"` lines it up on the right, e.g. for amounts, `heading` is drawn in place of its label, e.g. a Checkbox that selects every row, `footer` is its cell in a row under the rest, e.g. a total, and `sort(a, b)` makes its heading a button that sorts the rows by it: ascending, descending, then back to their own order. `sort: true` makes it a button for `setSort` to sort by.',
    },
    { name: "rows", type: "T[]", description: "The data." },
    {
      name: "caption",
      type: "string",
      description: 'Under it, and read with it, e.g. "4 of 46 users".',
    },
    {
      name: "sort, setSort",
      type: "Sort, (sort?: Sort) => void",
      description:
        "`{ by, dir }`: the column's key or label, and 1 or -1, so hiding columns doesn't move it. Given, the rows come sorted, e.g. by a server sorting every page, and the headings only say which way.",
    },
    {
      name: "children",
      type: "JSX.Element",
      description:
        "A TableEmpty, shown when there are no rows; without one, it says there's nothing to show.",
    },
    { name: "class", type: "Class", description: "e.g. a max height, so the header sticks." },
  ],
} satisfies Doc;
