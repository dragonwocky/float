import { english } from "@dragonwocky/float";

import type { Doc } from "../client/docs";

// each word that's a function: what it's given, and what it says in English
const functions: Record<string, { type: string; says: string }> = {
  page: { type: "(page: number) => string", says: '"Page 2"' },
  reveal: { type: "(label: string) => string", says: '"Reveal password"' },
  hide: { type: "(label: string) => string", says: '"Hide password"' },
  clear: { type: "(label: string) => string", says: '"Clear region"' },
  remove: { type: "(name: string) => string", says: '"Remove web"' },
  chooseFiles: { type: "(multiple: boolean) => string", says: '"Choose files" or "Choose a file"' },
  dropFiles: {
    type: "(multiple: boolean) => string",
    says: '"Drop files here, or" or "Drop a file here, or"',
  },
  press: { type: "(keys: string) => string", says: '"Press Control+K"' },
};

export default {
  group: "Utilities",
  description: "The words float shows and reads out itself, in an app's own language.",
  summary:
    "Float's components name their own buttons and regions, e.g. Close, Previous month and Loading, in English. Wrap the app, or any part of it, in `Locale` with the words to use instead: any left out are the ones around it, or English. Its `value` is a `Words`, whose every key is listed below with its English; those that take a value, e.g. a page's number, are functions.",
  imports: 'import { english, Locale, useLocale, type Words } from "@dragonwocky/float";',
  props: [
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
    ...Object.entries(english).map(([key, word]) => ({
      name: key,
      type: functions[key]?.type ?? "string",
      description: functions[key] ? `e.g. ${functions[key].says}` : `"${String(word)}"`,
    })),
  ],
} satisfies Doc;
