import type { Doc } from "../client/docs";

export default {
  group: "Editors",
  imports: 'import { TableEditor, type EditorColumn } from "@dragonwocky/float";',
  description: "Rows of the same fields, edited in place as a table, e.g. an invoice's items.",
  summary:
    "Use it to edit rows of the same fields in place, e.g. an invoice's items; use ListEditor for items edited elsewhere, e.g. in a Dialog. Name each field after its row, so it's clear which is which out of context. It only draws the rows and sets them: what's in a row, adding, removing and checking them are the app's, with its `actions`, its rows' `rowActions`, its `form` as the last row, and its fields' own checks, e.g. `validate`.",
} satisfies Doc;
