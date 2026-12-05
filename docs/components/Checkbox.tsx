import type { Doc } from "../src/docs";

export default {
  group: "Forms",
  description: "Turns one option on or off, or picks any number from a few.",
  enforces: [
    "It's a native checkbox, drawn as a box that fills with the accent colour, with a tick, when checked.",
    "Its label is beside it and toggles it too, and it centres on the label's first line.",
  ],
  props: [
    { name: "label", type: "string", description: "What checking it means." },
    {
      name: "hideLabel",
      type: "boolean",
      description: "For screen readers only, when where it sits says what it is.",
    },
    { name: "checked", type: "boolean", description: "Whether it's checked." },
    {
      name: "mixed",
      type: "boolean",
      description:
        "Half-ticked: filled, without a tick, e.g. a checkbox that selects all when only some are. Clicking it checks it.",
    },
    {
      name: "setChecked",
      type: "(checked: boolean) => void",
      description: "Called when it's toggled.",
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
  accessibility: [
    "It's a native checkbox, toggled with Space, and announced with its state.",
    "Its label wraps it, so the label's text is part of what can be clicked or tapped.",
  ],
  dos: [
    "Use it for choices that are saved with a form; use Switch for a setting that applies at once.",
  ],
} satisfies Doc;
