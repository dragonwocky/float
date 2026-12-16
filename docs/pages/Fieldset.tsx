import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "Several fields under one name, e.g. an address's, or a set of checkboxes.",
  summary:
    "Use it for fields that are answered together, e.g. the parts of an address, or checkboxes and switches that pick from one list. Its legend is a heading, set apart from its fields' labels, and its hint and error are about them all. For one choice of several, use Radios or Segmented, which are a single field.",
  props: [
    { name: "label", type: "string", description: "What its fields are for, as its legend." },
    { name: "hideLabel", type: "boolean", description: "For screen readers only." },
    {
      name: "optional",
      type: "boolean",
      default: "false",
      description:
        'Says it can be left empty, with "Optional" after the label; mark the fewer of required and optional fields.',
    },
    { name: "hint", type: "string", description: "About all of its fields, under its legend." },
    {
      name: "error",
      type: "string",
      description: "What's wrong with them together, e.g. none chosen, under its fields.",
    },
    { name: "disabled", type: "boolean", description: "Disables all of its fields." },
    {
      name: "children",
      type: "JSX.Element",
      description: "Its fields, spaced with a Stack: `group` for fields, closer for checkboxes.",
    },
    { name: "class", type: "Class", description: "On its `<fieldset>`." },
  ],
} satisfies Doc;
