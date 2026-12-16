import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "Picks one, or any number, of a list of options, filtered by typing.",
  summary:
    "Use it for six or more options, or to pick any number with `values`; show fewer as Radios. Typing filters its options, and a multi-select's `clearTo` sets what Clear restores.",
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
      type: "{ value, label, icon?, disabled?, group? }[]",
      description:
        "What can be chosen. `icon` returns an icon, or a small `<img>`, e.g. a flag, shown before the label, and in the button once it's chosen. `group` lists it under that heading, with the rest of its group, in the order each group first appears.",
    },
    { name: "value", type: "string", description: "The chosen option, for picking one." },
    {
      name: "setValue",
      type: "(value: string) => void",
      description: "Called when one is chosen.",
    },
    {
      name: "values",
      type: "string[]",
      description: "Given instead of `value`, for picking any number of options.",
    },
    {
      name: "setValues",
      type: "(values: string[]) => void",
      description: "Called as they're picked.",
    },
    {
      name: "clearTo",
      type: '"all" | "none"',
      default: '"none"',
      description: 'What the clear button restores in a multi-select; use "all" for filters.',
    },
    {
      name: "searchable",
      type: "boolean",
      default: "true",
      description: "Whether the styled picker includes a filter input.",
    },
    {
      name: "trigger",
      type: "(selected?: Option) => JSX.Element",
      description: "Custom contents for the picker trigger, e.g. a sidebar item.",
    },
    {
      name: "triggerClass",
      type: "Class",
      description: "Classes on the custom trigger and its fallback.",
    },
    {
      name: "pickerClass",
      type: "Class",
      description: "Classes on the native picker, when the browser supports styling it.",
    },
    {
      name: "aria-keyshortcuts",
      type: "string",
      description: "Keyboard shortcuts that open or change the select.",
    },
    {
      name: "match",
      type: "(query: string, label: string) => boolean",
      default: "contains, ignoring case",
      description: "Whether a option's label matches what's typed, e.g. a fuzzy match.",
    },
    {
      name: "placeholder",
      type: "string",
      description: "Shown until one is chosen, rather than choosing the first.",
    },
    {
      name: "icon",
      type: "() => JSX.Element",
      description: "Before its label, e.g. a filter icon that says what it picks.",
    },
    { name: "empty", type: "string", description: "Shown, disabled, when there are no options." },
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
      description: "Fades it to half. It's disabled when there are no options, too.",
    },
    {
      name: "fullWidth",
      type: "boolean",
      default: "false",
      description: "Fills its parent instead of sizing to its contents.",
    },
    { name: "name", type: "string", description: "The name submitted with a form." },
    { name: "class", type: "Class", description: "On its wrapper." },
  ],
} satisfies Doc;
