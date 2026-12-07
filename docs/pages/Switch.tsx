import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "A setting that's on or off, and takes effect at once.",
  design: [
    "Drawn as a Checkbox: tinted when on, its knob as the tick, sliding unless reduced motion is preferred.",
  ],
  props: [
    { name: "label", type: "string", description: "The setting." },
    {
      name: "hideLabel",
      type: "boolean",
      description: "For screen readers only, when where it sits says what it is.",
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
      description: "How to fill it in, under it until there's an error.",
    },
    {
      name: "error",
      type: "string",
      description: "What's wrong with it and how to fix it, in place of its hint.",
    },
    { name: "disabled", type: "boolean", description: "Fades it to half, with its label." },
    { name: "class", type: "Class", description: "On its label." },
  ],
  semantics: [
    'A checkbox with the `switch` attribute and `role="switch"`, announced as on or off.',
  ],
  donts: ["Don't use it in a form that's saved with a button: use a Checkbox."],
} satisfies Doc;
