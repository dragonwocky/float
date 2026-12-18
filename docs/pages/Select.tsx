import type { Doc } from "../client/docs";

export default {
  group: "Choices",
  description: "Picks one, or any number, of a list of options, filtered by typing.",
  summary:
    "Use it for six or more options, or to pick any number with `values`; show fewer as Radios. Past a dozen options, typing filters them; fewer jump to what's typed, as a native select does. A multi-select's `clearTo` sets what Clear restores.",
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
      name: "trigger",
      type: "(selected?: Option) => JSX.Element",
      description:
        "Drawn in place of the field, e.g. a sidebar item, styled by you; hover it with `group-hover:`, as the select is the group.",
    },
    {
      name: "side",
      type: '"above"',
      description:
        "Opens its options above it, e.g. at the foot of a sidebar; below by default. Either flips where there's no room.",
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
    {
      name: "empty",
      type: "string",
      default: '"Nothing to show."',
      description: "Shown, disabled, when there are no options.",
    },
    {
      name: "hint",
      type: "string",
      description: "How to fill it in, under it, kept with an error.",
    },
    {
      name: "error",
      type: "string",
      description: "What's wrong with it and how to fix it, under its hint.",
    },
    {
      name: "disabled",
      type: "boolean",
      description: "Fades it to half. It's disabled when there are no options, too.",
    },
    { name: "name", type: "string", description: "The name submitted with a form." },
    { name: "class", type: "Class", description: "On its wrapper." },
  ],
} satisfies Doc;
