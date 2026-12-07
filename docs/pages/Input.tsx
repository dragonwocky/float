import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "A field for a line of text, with its label and any error.",
  design: [
    "Its label is above it, closer to it than to the field before.",
    "Its text is 14px, or 16px on touch screens, so phones don't zoom in.",
    "An error shows under it in red, with a red ring.",
  ],
  props: [
    {
      name: "label",
      type: "string",
      description:
        'What to type. Put format rules here too, e.g. "Slug (lowercase letters and dashes)".',
    },
    {
      name: "hideLabel",
      type: "boolean",
      description: "For screen readers only, when where it sits says what it is.",
    },
    { name: "value", type: "string", description: "What's in it." },
    {
      name: "setValue",
      type: "(value: string) => void",
      description: "Called as it's typed into.",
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
      name: "validate",
      type: "(value: string) => string | undefined",
      description:
        "What's wrong with a value, or nothing. Checked with the browser's own checks, e.g. `required` or `pattern`, and shown once it's been left or its form submitted; `error` is shown over it.",
    },
    {
      name: "prefix",
      type: "JSX.Element",
      description: "In the box, before what's typed, e.g. a currency.",
    },
    {
      name: "suffix",
      type: "JSX.Element",
      description: "In the box, after what's typed, e.g. a unit.",
    },
    {
      name: "placeholder",
      type: "string",
      description: "An example value. Not instructions, which vanish as you type.",
    },
    {
      name: "type",
      type: '"text" | "email" | "password" | "tel" | "url" | "search" | "number" | "date" | "time" | "datetime-local" | "color"',
      default: '"text"',
      description:
        "What's typed, which picks the keyboard on touch screens and how it's checked. For a checkbox or radio, use Checkbox or Radios; for a search, use Search, which names it as one.",
    },
    { name: "name", type: "string", description: "Submitted with its form." },
    {
      name: "required",
      type: "boolean",
      description: "Must be filled in; checked by the browser.",
    },
    { name: "disabled", type: "boolean", description: "Fades it to half." },
    {
      name: "autocomplete",
      type: "string",
      description: 'What browsers can fill it with, e.g. "email".',
    },
    {
      name: "inputmode",
      type: "string",
      description: 'The keyboard on touch screens, e.g. "numeric".',
    },
    {
      name: "spellcheck",
      type: "boolean",
      description: "Whether the browser checks its spelling.",
    },
    { name: "pattern", type: "string", description: "A regular expression the value must match." },
    {
      name: "min",
      type: "number | string",
      description: "The lowest value, for number, date and time types.",
    },
    {
      name: "max",
      type: "number | string",
      description: "The highest value, for number, date and time types.",
    },
    {
      name: "step",
      type: "number | string",
      description: "What the value moves by, for number, date and time types.",
    },
    { name: "minlength", type: "number", description: "The fewest characters it takes." },
    { name: "maxlength", type: "number", description: "The most characters it takes." },
    { name: "ref", type: "Ref<HTMLInputElement>", description: "The `<input>`." },
    {
      name: "class",
      type: "Class",
      description: "On the `<input>`, or the box around it with a prefix or suffix.",
    },
  ],
  semantics: [
    "Its `<label>` names it; an error marks it `aria-invalid`, describes it, and is announced as it appears.",
    'A prefix or suffix isn\'t read: put a unit that matters in the label too, e.g. "Price (AUD)".',
  ],
  dos: [
    "Set `autocomplete` on fields for personal details, so browsers can fill them.",
    "Check values with `validate` or the browser's own checks, which wait until the field's been left or submitted, rather than computing `error` as it's typed.",
  ],
  donts: ["Don't rely on the placeholder as the label."],
} satisfies Doc;
