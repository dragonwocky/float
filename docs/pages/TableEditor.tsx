import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  imports: 'import { TableEditor, type EditorColumn } from "@dragonwocky/float";',
  description:
    "Rows of the same fields, edited in place as a table, with a last row to add another, e.g. an invoice's items.",
  summary:
    "Use it to edit rows of the same fields in place, e.g. an invoice's items, adding rows from its last one. Name each field after its row, so it's clear which is which out of context, and give the add row's fields placeholders. Use `drafts` where saving a row does something, e.g. sends it to a server, so `setRows` can refuse it.",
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
      type: "(rows: T[]) => unknown",
      description:
        "Called as rows change. Returning `false`, or a promise of it, refuses the change, e.g. when saving it failed, and keeps what's typed.",
    },
    {
      name: "blank",
      type: "() => T",
      description: "The add row's values, before anything's typed.",
    },
    {
      name: "key",
      type: "(row: T) => string",
      description:
        "What tells a row apart, e.g. its id, so its unsaved edits, error and selection stay with it when `rows` change from elsewhere, e.g. filtered, reloaded or sorted. Without it they're kept by index, which suits rows that only this changes.",
    },
    {
      name: "columns",
      type: "EditorColumn<T>[]",
      description:
        'As a Table\'s: each with a `label` over it, for sighted users, and its `cell`, `(row: Accessor<T>, set: (row: T) => void, index: number) => JSX.Element`, a row\'s field, with a hidden label that says which row, e.g. "Price of item 2"; the add row\'s `index` is `rows.length`, the row it\'ll be. A `width`, as a grid track, e.g. "5rem" or "minmax(0, 2fr)", but not one sized by its fields, e.g. "auto", as each row is laid out on its own; or it shares what\'s left. One given `sort` has a heading that sorts the rows shown: ascending, descending, then back to their own order, in which alone they can be moved.',
    },
    {
      name: "add",
      type: "string",
      default: '"Add"',
      description: 'The add button\'s label, e.g. "Add item".',
    },
    {
      name: "check",
      type: "(row: T, rows: T[], index: number) => string | undefined",
      description:
        "Why a row can't be added or saved, e.g. a name that's taken. Shown under it, with its ring red.",
    },
    {
      name: "drafts",
      type: "boolean",
      description:
        "A row's edits wait to be saved, with Enter or its save button, or undone, with Escape or its undo button, rather than being set as they're typed.",
    },
    {
      name: "actions",
      type: "(row: Accessor<T>, index: number) => JSX.Element",
      description: "More buttons for each row, before its remove button, e.g. Actions.",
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
        "Rows can be moved: dragged by the handle beside each, outside the table to its left, so leave it room there; or with its arrow keys, or alt and the arrow keys from any of their fields.",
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
