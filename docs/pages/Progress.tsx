import type { Doc } from "../client/docs";

export default {
  group: "Status",
  description: "Shows how far along something is, e.g. an upload, with its value beside its label.",
  summary:
    "Use it for how far along something is, e.g. an upload or a setup's steps, with a `tone` for a state such as an error.",
  props: [
    { name: "label", type: "string", description: "What's in progress." },
    {
      name: "hideLabel",
      type: "boolean",
      description: "For screen readers only, when where it sits says what it is.",
    },
    {
      name: "value",
      type: "number",
      description:
        "How far along it is; left out while that's unknown, e.g. before an upload's size is, and a short bar slides across.",
    },
    { name: "max", type: "number", default: "100", description: "Its value when done." },
    {
      name: "format",
      type: "(value: number) => string",
      description: 'How its value is written, e.g. "3 of 8".',
    },
    {
      name: "tone",
      type: '"accent" | "neutral" | "info" | "success" | "warning" | "danger"',
      default: '"accent"',
      description: "Its fill's colour. Say what a status means in its label, hint or value too.",
    },
    { name: "hint", type: "string", description: "More about it, under it." },
    { name: "class", type: "Class", description: "On its wrapper." },
  ],
} satisfies Doc;
