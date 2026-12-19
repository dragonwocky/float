import type { Doc } from "../client/docs";

export default {
  imports: 'import { TableEditor, type EditorColumn } from "@dragonwocky/float";',
  description: "Rows of the same fields, edited in place as a table, e.g. an invoice's items.",
  summary:
    "Use it to edit rows of the same fields in place, e.g. an invoice's items. For items edited elsewhere, e.g. in a Dialog, use ListEditor.\n\nName each field after its row, so it's clear out of context. It only draws the rows and sets them: what a row holds, and adding, removing and checking rows, are yours, with its `actions`, its rows' `rowActions`, its `form` as the last row, and its fields' own checks, e.g. `validate`.\n\nTo save rows one at a time, put Save and Undo in `rowActions`, and give `edited`, so they stay shown on a row with changes. Ask before they're lost with [beforeNavigate](/utilities/router).",
} satisfies Doc;
