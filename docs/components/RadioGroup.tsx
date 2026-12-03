import type { Doc } from "../src/docs";

export default {
  group: "Forms",
  description: "Picks one of a few options, all in view.",
  imports: 'import RadioGroup, { type Option } from "sparks/RadioGroup";',
  enforces: [
    "Options are the browser's own radios, in the accent colour.",
    "An option's description sits closer to it than to the next option.",
  ],
  props: [
    { name: "label", type: "string", description: "What's being chosen." },
    {
      name: "options",
      type: "Option[]",
      description: "`{ value, label, description?, disabled? }`.",
    },
    { name: "value", type: "string", description: "The chosen option's value." },
    {
      name: "setValue",
      type: "(value: string) => void",
      description: "Called when another is chosen.",
    },
    {
      name: "name",
      type: "string",
      description: "The name submitted with a form. Unique unless given.",
    },
    { name: "class", type: "Class", description: "On its `<fieldset>`." },
  ],
  accessibility: [
    "It's a `<fieldset>` named by its `<legend>`, so each option is read with the question.",
    "Tab reaches the chosen option, and arrow keys choose another.",
  ],
  dos: ["Use it for two to five options; use Select for more."],
} satisfies Doc;
