import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "Picks one of a few options, all in view.",
  summary:
    "Use it for two to five options, all in view, when only one can be picked; use Select for more, and Segmented for a short choice that changes a view at once. Give an option a `description` when its label needs one.",
  imports: 'import { Radios, type RadioOption } from "@dragonwocky/float";',
  props: [
    { name: "label", type: "string", description: "What's being chosen." },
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
} satisfies Doc;
