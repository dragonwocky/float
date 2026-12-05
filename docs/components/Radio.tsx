import type { Doc } from "../src/docs";

export default {
  group: "Forms",
  description: "Picks one of a few options, all in view.",
  imports: 'import Radio, { type Option } from "sparks/Radio";',
  enforces: [
    "Options are drawn as Checkbox's are, but round and without the tick.",
    "An option's description sits closer to it than to the next option.",
  ],
  props: [
    { name: "label", type: "string", description: "What's being chosen." },
    {
      name: "hideLabel",
      type: "boolean",
      description: "For screen readers only, when where it sits says what it is.",
    },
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
      name: "disabled",
      type: "boolean",
      description: "Disables every option, fading each to half.",
    },
    { name: "class", type: "Class", description: "On its `<fieldset>`." },
  ],
  accessibility: [
    "It's a `<fieldset>` named by its `<legend>`, so each option is read with the question.",
    "Tab reaches the chosen option, and arrow keys choose another.",
  ],
  dos: ["Use it for two to five options; use Select for more."],
} satisfies Doc;
