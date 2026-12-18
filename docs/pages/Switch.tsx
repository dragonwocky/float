import type { Doc } from "../client/docs";

export default {
  group: "Choices",
  description: "A setting that's on or off, and takes effect at once.",
  summary:
    "Use it for a setting that takes effect at once, e.g. turning on notifications; use a Checkbox for a choice saved with a form.",
  props: [
    { name: "label", type: "string", description: "The setting." },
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
    { name: "checked", type: "boolean", description: "Whether it's on." },
    {
      name: "setChecked",
      type: "(checked: boolean) => void",
      description: "Called when it's switched.",
    },
    { name: "name", type: "string", description: "The name submitted with a form." },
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
    { name: "disabled", type: "boolean", description: "Fades it to half, with its label." },
    { name: "class", type: "Class", description: "On its label." },
  ],
} satisfies Doc;
