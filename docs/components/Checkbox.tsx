import type { Doc } from "../src/docs";

export default {
  group: "Forms",
  description: "Turns one option on or off, or picks any number from a few.",
  imports: 'import Checkbox, { checkClass } from "sparks/Checkbox";',
  enforces: [
    "It's the browser's own checkbox, in the accent colour.",
    "Its label is beside it and toggles it too, and it centres on the label's first line.",
  ],
  props: [
    { name: "label", type: "string", description: "What checking it means." },
    {
      name: "hideLabel",
      type: "boolean",
      description: "For screen readers only, e.g. to select a row of a table.",
    },
    { name: "checked", type: "boolean", description: "Whether it's checked." },
    {
      name: "onChange",
      type: "(checked: boolean) => void",
      description: "Called when it's toggled.",
    },
    { name: "name", type: "string", description: "The name submitted with a form." },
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
