import type { Doc } from "../client/docs";

export default {
  group: "Editors",
  imports: 'import { ListEditor, ListRow } from "@dragonwocky/float";',
  description:
    "A List whose rows can be moved, with actions in its header, e.g. a document's blocks or a recipe's steps.",
  summary:
    "Use it for items in an order the reader sets, edited elsewhere, e.g. each in a Dialog opened from its row; use TableEditor for rows of fields edited in place. It only draws the rows and moves them: what's in an item, adding, editing and removing them are the app's, with its `actions`, its ListRows and its `form` as the last row, so items of different kinds, e.g. blocks, are just rows drawn differently.",
  props: [
    { name: "label", type: "string", description: 'What the items are, e.g. "Blocks".' },
    {
      name: "hideLabel",
      type: "boolean",
      description: "For screen readers only, when where it sits says what it is.",
    },
    {
      name: "optional",
      type: "boolean",
      default: "false",
      description:
        'Says it can be left empty, with "Optional" after the label; mark the fewer of required and optional fields.',
    },
    { name: "items", type: "T[]", description: "The items, in order." },
    {
      name: "setItems",
      type: "(items: T[]) => void",
      description: "Called with them in their new order as one's moved.",
    },
    {
      name: "key",
      type: "(item: T) => unknown",
      description:
        "What tells an item apart, e.g. its id, so its row is kept as it's moved or the items change; the item itself without it.",
    },
    {
      name: "children",
      type: "(item: Accessor<T>, index: Accessor<number>) => JSX.Element",
      description:
        "A ListRow for each item, after its handle: dragged, or moved with its arrow keys. A lone item has none.",
    },
    {
      name: "actions",
      type: "JSX.Element",
      description: "Controls at the end of its header, e.g. to add an item, or a Menu of kinds.",
    },
    {
      name: "form",
      type: "JSX.Element",
      description:
        "The last row, a form of its own, e.g. a field to add an item, with its buttons in `formActions`. Its fields share what's left before them, as a TableEditor's columns do. Its fields don't submit the form it's in, or stop it.",
    },
    {
      name: "formActions",
      type: "JSX.Element",
      description:
        "The form's buttons, at its end, centred on its fields' line and in line with the rows' buttons, e.g. a small `type=\"submit\"` Button.",
    },
    {
      name: "submit",
      type: "() => void",
      description:
        'Called as `form` is submitted, with Enter in a field or a `type="submit"` Button, once its fields\' checks pass.',
    },
    {
      name: "empty",
      type: "JSX.Element",
      description: 'In a ListEmpty when there are no items; "Nothing to show." without it.',
    },
    {
      name: "hint",
      type: "string",
      description: "How to fill it in, under it, kept with an error.",
    },
    {
      name: "error",
      type: "string",
      description: "What's wrong with it and how to fix it, under its hint.",
    },
    { name: "disabled", type: "boolean", description: "Its handles, and what's in its rows." },
    { name: "class", type: "Class", description: "On its wrapper." },
  ],
} satisfies Doc;
