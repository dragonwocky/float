import { english } from "@dragonwocky/float";

import type { Doc } from "../client/docs";

// each word that's a function: what it's given, and what it says in English
const functions: Record<string, { type: string; says: string }> = {
  page: { type: "(page: number) => string", says: '"Page 2"' },
  timeFrom: { type: "(time: string) => string", says: '"Choose 09:00 or later"' },
  timeUntil: { type: "(time: string) => string", says: '"Choose 17:00 or earlier"' },
  timeStep: { type: "(step: number) => string", says: '"Choose a time in steps of 15 minutes"' },
  reveal: { type: "(label: string) => string", says: '"Reveal password"' },
  hide: { type: "(label: string) => string", says: '"Hide password"' },
  clear: { type: "(label: string) => string", says: '"Clear region"' },
  remove: { type: "(name: string) => string", says: '"Remove web"' },
  chooseFiles: { type: "(multiple: boolean) => string", says: '"Choose files" or "Choose a file"' },
  dropFiles: {
    type: "(multiple: boolean) => string",
    says: '"Drop files here, or" or "Drop a file here, or"',
  },
  sortBy: {
    type: '(label: string, order?: "ascending" | "descending") => string',
    says: '"Sort by name, ascending"',
  },
  selected: { type: "(count: number) => string", says: '"3 selected"' },
  moveRow: { type: "(row: number) => string", says: '"Move row 2"' },
  selectRow: { type: "(row: number) => string", says: '"Select row 2"' },
  zoomable: { type: "(label: string) => string", says: '"Floor plan, zoomable"' },
  keepSide: {
    type: "(keep: string, from: number, to: number) => string",
    says: '"Keep current, lines 4 to 6"',
  },
  resolveFirst: { type: "(count: number) => string", says: '"Resolve all 2 changes first."' },
  fixFirst: { type: "(count: number) => string", says: '"Fix the error first."' },
  heading: { type: "(level: number) => string", says: '"Heading 2"' },
  edit: { type: "(name: string) => string", says: '"Edit callout"' },
  press: { type: "(keys: string) => string", says: '"Press Control+K"' },
};

export default {
  group: "Utilities",
  description: "The words float shows and reads out itself, in an app's own language.",
  summary:
    "Float's components name their own buttons and regions, e.g. Close, Previous month and Loading, in English. Wrap the app, or any part of it, in `Locale` with the words to use instead: any left out are the ones around it, or English. Its `value` is a `Words`, whose every key is listed below with its English; those that take a value, e.g. a page's number, are functions. Its `lang` sets the language dates and file sizes are written in, and which day a Calendar's week starts on.",
  imports: 'import { english, Locale, useLocale, type Words } from "@dragonwocky/float";',
  exports: [
    {
      name: "Locale",
      type: "Component<{ value: Partial<Words> }>",
      description: "Sets the words float uses inside it; can be nested, e.g. for one section.",
    },
    {
      name: "useLocale",
      type: "() => Words",
      description: "The words in use where it's called, for an app's own components.",
    },
    {
      name: "english",
      type: "Words",
      description: "Every word, in English: the defaults, listed below.",
    },
    {
      name: "lang",
      type: "string",
      description:
        'The language dates and file sizes are written in, e.g. "fr"; the browser\'s if left out.',
    },
    ...Object.entries(english)
      .filter(([key]) => key !== "lang")
      .map(([key, word]) => ({
        name: key,
        type: functions[key]?.type ?? "string",
        description: functions[key] ? `e.g. ${functions[key].says}` : `"${String(word)}"`,
      })),
  ],
} satisfies Doc;
