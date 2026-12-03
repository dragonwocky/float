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
      description:
        "Keeps the label for screen readers only, for a field whose purpose is clear from where it sits.",
    },
    { name: "value", type: "string", description: "What's in it." },
    {
      name: "setValue",
      type: "(value: string) => void",
      description: "Called as it's typed into.",
    },
    { name: "error", type: "string", description: "What's wrong with it and how to fix it." },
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
        "What's typed, which picks the keyboard on touch screens and how it's checked. For a checkbox or radio, use Checkbox or RadioGroup; for a search, use Search, which names it as one.",
    },
    {
      name: "name, required, autocomplete, inputmode, spellcheck",
      type: "",
      description: "As on `<input>`.",
    },
    { name: "ref", type: "Ref<HTMLInputElement>", description: "The `<input>`." },
    { name: "class", type: "Class", description: "On the `<input>`." },
  ],
  accessibility: [
    "Its `<label>` names it, so clicking the label focuses it.",
    "An error marks it `aria-invalid`, describes it with `aria-describedby`, and is announced as it appears.",
    "Set `autocomplete` on fields for personal details, so browsers can fill them.",
  ],
  dos: [
    "Show an error once someone has left the field or submitted, not while they're still typing.",
  ],
  donts: ["Don't rely on the placeholder as the label."],
} satisfies Doc;
