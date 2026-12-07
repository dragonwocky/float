import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "Picks one, or any number, of a list of options, filtered by typing.",
  design: [
    "Opens below unless there's no room.",
    "Typing filters the options, rather than jumping to the first match; Arrow up from the first option goes back to the filter.",
    "Drawn by sparks where the browser supports `appearance: base-select`; elsewhere it's the browser's own, without the filter.",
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
      type: "{ value, label, icon?, disabled? }[]",
      description:
        "What can be chosen. `icon` returns an icon, or a small `<img>`, e.g. a flag, shown before the label, and in the button once it's chosen.",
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
      description:
        "Given instead of `value`, for picking any number, with an option to pick all or none.",
    },
    {
      name: "setValues",
      type: "(values: string[]) => void",
      description: "Called as they're picked.",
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
    { name: "name", type: "string", description: "The name submitted with a form." },
    { name: "class", type: "Class", description: "On its wrapper." },
  ],
  semantics: [
    "A native `<select>`, so the browser keeps its keyboard support and how screen readers announce it.",
  ],
  dos: ["Use it for six or more options; show fewer as Radios."],
} satisfies Doc;
