import type { Doc } from "../client/docs";

export default {
  description: "A TableEditor's column: its heading, and each row's field in it.",
  summary:
    "Give a TableEditor an array of them as `columns`. Its `cell` is given the row and what sets it, so its field edits the row in place.",
  imports: 'import type { EditorColumn } from "@dragonwocky/float";',
} satisfies Doc;
