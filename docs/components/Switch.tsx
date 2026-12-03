import type { Doc } from "../src/docs";

export default {
  group: "Forms",
  description: "A setting that's on or off, and takes effect at once.",
  enforces: [
    "It's in the accent colour when on.",
    "Its knob slides, without motion when reduced motion is preferred.",
  ],
  props: [
    { name: "label", type: "string", description: "The setting." },
    { name: "checked", type: "boolean", description: "Whether it's on." },
    {
      name: "onChange",
      type: "(checked: boolean) => void",
      description: "Called when it's switched.",
    },
    { name: "name", type: "string", description: "The name submitted with a form." },
    { name: "class", type: "Class", description: "On its label." },
  ],
  accessibility: [
    "It's a checkbox with the `switch` attribute and `role=\"switch\"`, so it's announced as a switch that's on or off.",
    "It's switched with Space, and by clicking its label.",
    "In forced colours mode it's drawn by the system, so it stays visible.",
  ],
  donts: ["Don't use it in a form that's saved with a button: use a Checkbox."],
} satisfies Doc;
