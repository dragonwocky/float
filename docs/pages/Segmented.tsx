import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "Picks one of two to four short options, as a row of buttons.",
  imports: 'import { Segmented, type SegmentedOption } from "@dragonwocky/sparks";',
  design: [
    "One bordered row of options, a word or two each; the chosen one is filled, as a selected tab is.",
    "In forced colours mode the chosen option is outlined.",
  ],
  props: [
    { name: "label", type: "string", description: "What's being chosen." },
    {
      name: "options",
      type: "SegmentedOption[]",
      description: "`{ value, label, disabled? }`.",
    },
    { name: "value", type: "string", description: "The chosen option's value." },
    {
      name: "setValue",
      type: "(value: string) => void",
      description: "Called when another is chosen.",
    },
    {
      name: "hideLabel",
      type: "boolean",
      description: "For screen readers only, when where it sits says what it is.",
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
    "Native radios in a `<fieldset>`: Tab reaches the chosen option, and arrow keys choose another.",
  ],
  dos: ["Use it for a choice that changes a view at once, e.g. a chart's period."],
  donts: [
    "Don't use it for more than four options, or long labels: use Radios.",
    "Don't use it to switch between panels of content: that's Tabs.",
  ],
} satisfies Doc;
