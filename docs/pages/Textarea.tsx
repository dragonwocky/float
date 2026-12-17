import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "A field for text that may run to several lines.",
  summary:
    "Use it for text that may run to several lines, e.g. a description or a message; it grows as it's typed into, up to a limit. Use Input for one line, and an Editor for code or formatted text.",
  props: [
    { name: "label", type: "string", description: "What to write." },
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
      description: "Called as it's typed into.",
    },
    {
      name: "hint",
      type: "string",
      description: "How to fill it in, under it, kept with an error.",
    },
    {
      name: "error",
      type: "string",
      description: "What's wrong with it and how to fix it, under its hint.",
    },
    {
      name: "validate",
      type: "(value: string) => string | undefined",
      description:
        "What's wrong with a value, or nothing. Checked with the browser's own checks, e.g. `required` or `minlength`, and shown once it's been left or its form submitted; `error` is shown over it.",
    },
    {
      name: "placeholder",
      type: "string",
      description: "An example value, shown while it's empty.",
    },
    { name: "name", type: "string", description: "Submitted with its form." },
    {
      name: "required",
      type: "boolean",
      description: "Must be filled in; checked by the browser.",
    },
    { name: "minlength", type: "number", description: "The fewest characters it takes." },
    { name: "maxlength", type: "number", description: "The most characters it takes." },
    { name: "disabled", type: "boolean", description: "Fades it to half." },
    { name: "class", type: "Class", description: "On its box, which scrolls past 24rem." },
  ],
} satisfies Doc;
