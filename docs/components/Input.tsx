import type { Doc } from "../src/docs";

export default {
  group: "Forms",
  description: "A field for a line of text, with its label and any error.",
  enforces: [
    "Every field has a label, above it and closer to it than to the field before.",
    "Its text is 14px, or 16px on touch screens, so phones don't zoom in.",
    "An error is shown under it in red, and marks it with a red ring as well, not only colour.",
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
      name: "prefix, suffix",
      type: "JSX.Element",
      description: "In the box, before and after what's typed, e.g. a currency or a unit.",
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
        "What's typed, which picks the keyboard on touch screens and how it's checked. For a checkbox or radio, use Checkbox or Radio; for a search, use Search, which names it as one.",
    },
    {
      name: "name, required, disabled, autocomplete, inputmode, spellcheck, pattern, min, max, step, minlength, maxlength",
      type: "",
      description: "As on `<input>`.",
    },
    { name: "ref", type: "Ref<HTMLInputElement>", description: "The `<input>`." },
    {
      name: "class",
      type: "Class",
      description: "On the `<input>`, or the box around it with a prefix or suffix.",
    },
  ],
  accessibility: [
    "Its `<label>` names it, so clicking the label focuses it.",
    "An error marks it `aria-invalid`, describes it with `aria-describedby`, and is announced as it appears.",
    "Set `autocomplete` on fields for personal details, so browsers can fill them.",
    'A prefix or suffix is read with neither label nor value, so put the unit in the label too, e.g. "Price (AUD)", when it matters.',
  ],
  dos: [
    "Check values with `validate` or the browser's own checks, which wait until the field's been left or submitted, rather than computing `error` as it's typed.",
  ],
  donts: ["Don't rely on the placeholder as the label."],
} satisfies Doc;
