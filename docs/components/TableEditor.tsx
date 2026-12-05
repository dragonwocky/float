import type { Doc } from "../src/docs";

export default {
  group: "Forms",
  description:
    "Rows of the same fields, edited in place as a table, with a last row to add another, e.g. an invoice's items.",
  enforces: [
    "Its fields are drawn bare, so typed text lines up under the headings; the row being edited has a ring, red if a field in it has an error.",
    "Its header is a Table's: padded as one, set apart by its colour; a row is highlighted while it's hovered, unless it's selected.",
    "Selects keep their box, and a Switch or Checkbox in a row is centred on the fields' line, under its heading.",
    "Each row's buttons show on hover or focus, and always on touch screens. With `drafts`, an edited row shows save and undo in their place.",
    "Enter in the add row, or its +, adds what's typed, once its fields are valid and it passes `check`, and leaves focus there for the next.",
    "A dragged row follows the pointer, as the browser drags it, but stays where it is until it's dropped, with a line on the border it'll be dropped on. Escape, or dropping it elsewhere, cancels it.",
    "Its select-all checkbox is half-ticked while only some rows are selected.",
    "Narrower than 36rem, it scrolls sideways rather than squashing its columns, and a selection's buttons stay in view.",
  ],
  props: [
    { name: "label", type: "string", description: 'What the rows are, e.g. "Items".' },
    {
      name: "hideLabel",
      type: "boolean",
      description: "For screen readers only, when where it sits says what it is.",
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
      name: "children",
      type: "(row: Accessor<T>, set: (row: T) => void, index: number) => JSX.Element",
      description:
        "A row's fields, one per column, each with a hidden label that says which row, e.g. \"Price of item 2\". The add row's `index` is `rows.length`, the row it'll be.",
    },
    {
      name: "columns",
      type: "string",
      description:
        'The columns\' widths, as `grid-template-columns`, e.g. "1fr 5rem 7rem". Equal by default.',
    },
    {
      name: "headings",
      type: "(string | { label: string; sort?: (a: T, b: T) => number })[]",
      description:
        "Over the columns, for sighted users; screen readers read each field's label instead. One given `sort` is a button that sorts the rows shown: ascending, descending, then back to their own order, in which alone they can be moved.",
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
      description: "How to fill it in, under it until there's an error.",
    },
    {
      name: "error",
      type: "string",
      description: "What's wrong with it and how to fix it, in place of its hint.",
    },
    { name: "disabled", type: "boolean", description: "Every field in it, and its buttons." },
    { name: "class", type: "Class", description: "On its wrapper." },
  ],
  accessibility: [
    "It's a `<fieldset>`, named by its label, and its rows are a list, so their count is read.",
    'Each button and checkbox names its row: "Remove row 2", "Select row 2".',
    'A sortable heading\'s name says how it sorts: "Sort by name, ascending".',
    "A row's error, and how many are selected, are announced as they change.",
    "Removing a row focuses the row that takes its place, or the add row.",
    "A moved row keeps focus where it was, on its handle or the same field. Its handle's name, \"Move row 3\", says where it's gone.",
    "The add row's fields are outside any form, so their blank required fields don't stop it being submitted.",
  ],
  dos: [
    "Name each field after its row, so it's clear which is which out of context.",
    "Give the add row's fields placeholders, so it reads as the place to add one.",
    "Use `drafts` where saving a row does something, e.g. sends it to a server, and `setRows` can refuse it.",
  ],
  donts: ["Don't use it to show rows that aren't edited here; that's a Table."],
} satisfies Doc;
