import type { Doc } from "../client/docs";

export default {
  description: "The column a Table or TableEditor is sorted by, and which way.",
  summary:
    "Keep one with `sort` and `setSort` to sort every page of rows yourself, e.g. on the server, rather than only the rows the table has.",
  imports: 'import type { Sort } from "@dragonwocky/float";',
} satisfies Doc;
