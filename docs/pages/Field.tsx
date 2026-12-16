import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "A label, hint and error around a control of your own.",
  summary:
    "Use it to give a control of your own the label, hint and error that float's fields have, by spreading the `control` it passes onto it. Set `group` for several controls, e.g. a set of checkboxes.",
  imports: 'import { Field, type Control } from "@dragonwocky/float";',
  props: [
    { name: "label", type: "string", description: "What the control is for." },
    { name: "hideLabel", type: "boolean", description: "For screen readers only." },
    {
      name: "optional",
      type: "boolean",
      default: "false",
      description:
        'Says it can be left empty, with "Optional" after the label; mark the fewer of required and optional fields.',
    },
    { name: "hint", type: "string", description: "How to fill it in." },
    { name: "error", type: "string", description: "What's wrong with it and how to fix it." },
    {
      name: "aside",
      type: "JSX.Element",
      description: "At the end of the label's line, e.g. a value or a count.",
    },
    {
      name: "children",
      type: "(control: Control) => JSX.Element",
      description:
        "The control, given `{ id, aria-describedby, aria-invalid }` to spread onto it; in a group, each control, given only `aria-invalid`.",
    },
    {
      name: "group",
      type: "boolean",
      description:
        "For several controls, e.g. radios: a `<fieldset>` named by a `<legend>`, which its hint and error describe.",
    },
    { name: "disabled", type: "boolean", description: "A group's, disabling all its controls." },
    { name: "class", type: "Class", description: "On its wrapper." },
  ],
} satisfies Doc;
