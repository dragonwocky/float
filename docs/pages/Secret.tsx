import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description:
    "A field for a value kept out of sight, e.g. an API key: dots until it's revealed with its button, or focused to edit it.",
  design: [
    "Hidden, it's eight dots whatever its length, and the value isn't in the page.",
    "Focused, it shows the value until it's left; its button keeps it shown.",
    "Without `setValue` it's read, not edited: the value is text, kept to one line so revealing it moves nothing around it.",
    "Its value is monospaced, so 0 and O are told apart.",
  ],
  props: [
    { name: "label", type: "string", description: 'What it is, e.g. "Stripe key".' },
    {
      name: "hideLabel",
      type: "boolean",
      description: "For screen readers only, when where it sits says what it is.",
    },
    { name: "value", type: "string", description: "What's in it." },
    {
      name: "setValue",
      type: "(value: string) => void",
      description: "Called as it's typed into. Without it, the value is read-only.",
    },
    {
      name: "revealed",
      type: "boolean",
      description:
        "Shown, e.g. by a button that reveals every one. Leave it undefined for its own button to decide.",
    },
    {
      name: "setRevealed",
      type: "(revealed: boolean) => void",
      description: "Called when its button is pressed.",
    },
    {
      name: "revealable",
      type: "boolean",
      default: "true",
      description:
        "`false` leaves out its button, so it's shown only while it's focused, e.g. in a row that adds a value.",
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
  semantics: [
    'Its button is named for the field, e.g. "Reveal stripe key", and `aria-pressed` while revealed.',
    "Hidden, the field is empty, so no value is read.",
  ],
  dos: [
    "Use it for values that grant access, e.g. keys, tokens and passwords stored for a service.",
  ],
  donts: [
    "Don't use it for the user's own password, which should be an Input with `type=\"password\"` and `autocomplete`, so password managers fill it.",
  ],
} satisfies Doc;
