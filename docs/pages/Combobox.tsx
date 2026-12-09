import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "Short values, typed in or picked from suggestions, and shown as tags.",
  design: [
    "Enter or a comma adds what's typed; a pasted list is split on its commas.",
    "A value already there isn't added or suggested again.",
    "Suggestions are those containing what's typed, ignoring case, unless `match` says otherwise.",
    "Strict, Enter adds the best match, and anything else is dropped.",
    "With nothing typed or picked, Enter submits the form it's in.",
  ],
  props: [
    { name: "label", type: "string", description: "What to add." },
    { name: "values", type: "string[]", description: "The tags." },
    {
      name: "setValues",
      type: "(values: string[]) => void",
      description: "Called as tags are added or removed.",
    },
    {
      name: "suggestions",
      type: "string[]",
      description: "Listed under it as it's focused, filtered by what's typed.",
    },
    {
      name: "strict",
      type: "boolean",
      description: "Only suggestions can be added, rather than anything typed.",
    },
    {
      name: "single",
      type: "boolean",
      description: "One tag, which adding another replaces, rather than any number.",
    },
    {
      name: "hideLabel",
      type: "boolean",
      description: "For screen readers only, when where it sits says what it is.",
    },
    {
      name: "match",
      type: "(query: string, suggestion: string) => boolean",
      default: "contains, ignoring case",
      description: "Whether a suggestion matches what's typed, e.g. a fuzzy match.",
    },
    {
      name: "placeholder",
      type: "string",
      description: "Shown until there's a tag.",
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
    {
      name: "name",
      type: "string",
      description: "Submitted with a form once for each tag.",
    },
    {
      name: "disabled",
      type: "boolean",
      description: "Fades it to half, and hides its tags' remove buttons.",
    },
    { name: "class", type: "Class", description: "On its wrapper." },
  ],
  semantics: [
    'With suggestions, a `role="combobox"` input controlling a listbox: arrow keys move through them while focus stays in the field, and Escape closes them.',
    "Backspace in the empty field removes the last tag; each tag's remove button is named after it.",
  ],
  dos: ["Say how to add one in its hint, e.g. “Press Enter after each.”"],
} satisfies Doc;
