import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "Picks one of a few options, all in view.",
  imports: 'import { Radios, type RadioOption } from "@dragonwocky/sparks";',
  design: [
    "Drawn as Checkboxes, but round and without a tick.",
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
      type: "RadioOption[]",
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
  semantics: [
    "A `<fieldset>` named by its `<legend>`; Tab reaches the chosen option, and arrow keys choose another.",
  ],
  dos: ["Use it for two to five options; use Select for more."],
} satisfies Doc;
