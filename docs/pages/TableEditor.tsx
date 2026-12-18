import type { Doc } from "../client/docs";

export default {
  group: "Editors",
  imports: 'import { TableEditor, type EditorColumn } from "@dragonwocky/float";',
  description: "Rows of the same fields, edited in place as a table, e.g. an invoice's items.",
  summary:
    "Use it to edit rows of the same fields in place, e.g. an invoice's items; use ListEditor for items edited elsewhere, e.g. in a Dialog. Name each field after its row, so it's clear which is which out of context. It only draws the rows and sets them: what's in a row, adding, removing and checking them are the app's, with its `actions`, its rows' `rowActions`, its `form` as the last row, and its fields' own checks, e.g. `validate`.",
  props: [
    { name: "label", type: "string", description: 'What the rows are, e.g. "Items".' },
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
    { name: "rows", type: "T[]", description: "Each row's values." },
    {
      name: "setRows",
      type: "(rows: T[]) => void",
      description: "Called with every row as one's typed into or moved.",
    },
    {
      name: "sort, setSort",
      type: "Sort, (sort?: Sort) => void",
      description:
        "As a Table's: `{ by, dir }`, the column's key or label, and 1 or -1. Given, the rows come sorted, e.g. by a server, and are shown in their order; they can't be moved while it's set.",
    },
    {
      name: "key",
      type: "(row: T) => string",
      description:
        "What tells a row apart, e.g. its id, so its selection stays with it when `rows` change from elsewhere, e.g. filtered, reloaded or sorted. Without it, it's kept by index, which suits rows that only this changes.",
    },
    {
      name: "columns",
      type: "EditorColumn<T>[]",
      description:
        'As a Table\'s: each with a `label` over it, for sighted users, and its `cell`, `(row: Accessor<T>, set: (row: T) => void, index: number) => JSX.Element`, a row\'s field, with a hidden label that says which row, e.g. "Price of item 2". A `width`, as a grid track, e.g. "5rem" or "minmax(0, 2fr)", but not one sized by its fields, e.g. "auto", as each row is laid out on its own; or it shares what\'s left. A `key` names it in a `Sort` in place of its label. One given `sort(a, b)` has a heading that sorts the rows shown, not the array: ascending, descending, then back to their own order, in which alone they can be moved; `sort: true` makes it a button for `setSort` to sort by.',
    },
    {
      name: "rowActions",
      type: "(row: Accessor<T>, index: number) => JSX.Element",
      description:
        "Buttons at the end of each row, e.g. to remove it, shown as it's hovered or focused, as in a Table, and always on touch.",
    },
    {
      name: "actions",
      type: "JSX.Element",
      description: "Controls at the end of its header, in the actions column, e.g. to add a row.",
    },
    {
      name: "form",
      type: "JSX.Element",
      description:
        "The last row, a form of its own, e.g. to add a row: a field for each column. Its fields don't submit the form it's in, or stop it.",
    },
    {
      name: "formActions",
      type: "JSX.Element",
      description: 'The form\'s buttons, in the actions column, e.g. a `type="submit"` Button.',
    },
    {
      name: "submit",
      type: "() => void",
      description:
        'Called as `form` is submitted, with Enter in a field or a `type="submit"` Button, once its fields\' checks pass.',
    },
    {
      name: "bulk",
      type: "(selected: number[], clear: () => void) => JSX.Element",
      description:
        "Rows can be selected with checkboxes, and these act on them: shown in the header, with how many, in place of the headings. `selected` are indices in `rows`.",
    },
    {
      name: "reorder",
      type: "boolean",
      description:
        "Rows can be moved: dragged by the handle at the start of each; or with its arrow keys, or alt and the arrow keys from any of their fields.",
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
    { name: "disabled", type: "boolean", description: "Every field in it, and its buttons." },
    { name: "class", type: "Class", description: "On its wrapper." },
  ],
} satisfies Doc;
