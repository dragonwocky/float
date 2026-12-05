import type { Doc } from "../src/docs";

export default {
  group: "Forms",
  description: "Short values, typed in or picked from suggestions, and shown as tags.",
  enforces: [
    "Enter or a comma adds what's typed; a pasted list is split on its commas.",
    "A value already there isn't added again, or suggested.",
    "Suggestions match what's typed loosely, so typos and skipped letters still match.",
    "Strict, Enter adds the best match, and anything else typed is dropped.",
    "It looks like an Input, with its tags inside.",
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
  accessibility: [
    "Backspace in the empty field removes the last tag.",
    'With suggestions, it\'s an input with `role="combobox"` controlling a listbox, per the ARIA combobox pattern: arrow keys move through them while focus stays in the field, and Escape closes them.',
    "Each tag's remove button is named after it.",
  ],
  dos: ["Say how to add one in its hint, e.g. “Press Enter after each.”"],
} satisfies Doc;
