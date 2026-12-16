import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description:
    "A field for a value kept out of sight, e.g. an API key: dots until it's revealed with its button, or focused to edit it.",
  summary:
    "Use it for values that grant access, e.g. API keys and tokens stored for a service: it's hidden until it's revealed with its button or focused to edit, and without `setValue` it keeps what's typed itself, as an Input does. To show one that's read, not edited, use a Secret. Don't use it for the user's own password, which should be an Input with `type=\"password\"` and `autocomplete`, so password managers fill it.",
  props: [
    { name: "label", type: "string", description: 'What it is, e.g. "Stripe key".' },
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
    { name: "value", type: "string", description: "What's in it." },
    {
      name: "setValue",
      type: "(value: string) => void",
      description: "Called as it's typed into. Without it, it keeps what's typed itself.",
    },
    {
      name: "revealed",
      type: "boolean",
      description:
        "Shown, e.g. by a button that reveals every one. Without `setRevealed`, it has no button of its own; leave it undefined for its button to decide.",
    },
    {
      name: "setRevealed",
      type: "(revealed: boolean) => void",
      description: "Called when its button is pressed.",
    },
    {
      name: "name",
      type: "string",
      description: "Submits the value with its form, even while it's hidden.",
    },
    { name: "hint", type: "string", description: "As on Input." },
    { name: "error", type: "string", description: "As on Input." },
    {
      name: "validate",
      type: "(value: string) => string | undefined",
      description: "As on Input.",
    },
    { name: "placeholder", type: "string", description: "As on Input, shown while it's empty." },
    {
      name: "required",
      type: "boolean",
      description: "Must be filled in; checked by the browser.",
    },
    { name: "disabled", type: "boolean", description: "Fades it to half." },
    { name: "minlength", type: "number", description: "The fewest characters it takes." },
    { name: "maxlength", type: "number", description: "The most characters it takes." },
    { name: "class", type: "Class", description: "On the box around the field and its button." },
  ],
} satisfies Doc;
