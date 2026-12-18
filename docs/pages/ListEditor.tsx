import type { Doc } from "../client/docs";

export default {
  group: "Editors",
  imports: 'import { ListEditor, ListRow } from "@dragonwocky/float";',
  description:
    "A List whose rows can be moved, with actions in its header, e.g. a document's blocks or a recipe's steps.",
  summary:
    "Use it for items in an order people set, each edited elsewhere, e.g. in a Dialog opened from its row. For rows of fields edited in place, use TableEditor.\n\nIt only draws the rows and moves them. What an item holds, and adding, editing and removing them, are yours, with its `actions`, its ListRows and its `form` as the last row, so items of different kinds are just rows drawn differently.",
} satisfies Doc;
