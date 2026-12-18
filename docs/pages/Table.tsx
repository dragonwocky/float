import type { Doc } from "../client/docs";

export default {
  group: "Lists and tables",
  description: "Rows of values under labelled columns.",
  summary:
    "Use it to compare values across rows; use a List for things to open. Put it in a section whose heading says what it shows, and give it a `caption` for more, e.g. how many rows of how many it shows. When it shows one page of many, sort every page with `setSort`, as `sort(a, b)` sorts only the rows it has.",
  imports: 'import { Table, type Column } from "@dragonwocky/float";',
} satisfies Doc;
