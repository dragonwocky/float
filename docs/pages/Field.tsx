import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "A label, hint and error around a control of your own.",
  summary:
    "Use it to give a control of your own the label, hint and error that float's fields have, by spreading the `control` it passes onto it. For several fields under one name, e.g. a set of checkboxes, use a Fieldset.",
  imports: 'import { Field, type Control } from "@dragonwocky/float";',
} satisfies Doc;
