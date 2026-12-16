import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "Short values, typed in or picked from suggestions, and shown as tags.",
  summary:
    "Use it for short values kept as tags, e.g. labels or email addresses, typed in or picked from `suggestions`; make it `strict` to allow only suggestions. Enter or a comma adds what's typed, and a pasted list is split on its commas.",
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
      name: "optional",
      type: "boolean",
      default: "false",
      description:
        'Says it can be left empty, with "Optional" after the label; mark the fewer of required and optional fields.',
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
} satisfies Doc;
