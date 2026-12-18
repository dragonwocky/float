import type { Doc } from "../client/docs";

export default {
  group: "Editors",
  imports: 'import { ListEditor, ListRow } from "@dragonwocky/float";',
  description:
    "A List whose rows can be moved, with actions in its header, e.g. a document's blocks or a recipe's steps.",
  summary:
    "Use it for items in an order the reader sets, edited elsewhere, e.g. each in a Dialog opened from its row; use TableEditor for rows of fields edited in place. It only draws the rows and moves them: what's in an item, adding, editing and removing them are the app's, with its `actions`, its ListRows and its `form` as the last row, so items of different kinds, e.g. blocks, are just rows drawn differently.",
} satisfies Doc;
