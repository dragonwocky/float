import type { Doc } from "../client/docs";

export default {
  group: "Layout",
  description: "Rows of values under labelled columns.",
  summary:
    "Use it to compare values across rows; use a List for things to open. Put it in a section whose heading says what it shows, as it has no caption. When it shows one page of many, sort every page with `setSort`, as `sort(a, b)` sorts only the rows it has.",
  imports: 'import { Table, type Column } from "@dragonwocky/float";',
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
} satisfies Doc;
