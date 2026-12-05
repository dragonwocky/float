import type { Doc } from "../src/docs";

export default {
  group: "Forms",
  description: "A field for text that may run to several lines.",
  enforces: [
    "It looks and labels like an Input.",
    "It grows as it's typed into, up to a limit, then scrolls, as the CodeEditor does.",
  ],
  props: [
    { name: "label", type: "string", description: "What to write." },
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
        "What's wrong with a value, or nothing. Checked with the browser's own checks, e.g. `required` or `minlength`, and shown once it's been left or its form submitted; `error` is shown over it.",
    },
    {
      name: "placeholder, name, required, minlength, maxlength",
      type: "",
      description: "As on `<textarea>`.",
    },
    { name: "disabled", type: "boolean", description: "Fades it to half." },
    { name: "class", type: "Class", description: "On the `<textarea>`." },
  ],
  accessibility: [
    "As Input: labelled, with errors described and announced.",
    "It's as tall as what's in it, so nothing's hidden until it reaches its limit, and there's no handle to drag.",
  ],
} satisfies Doc;
