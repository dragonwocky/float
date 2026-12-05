import type { Doc } from "../src/docs";

export default {
  group: "Forms",
  description: "Picks one, or any number, of a list of options, filtered by typing.",
  enforces: [
    "Its list is an overlay, with a ring and a shadow, and options' corners concentric with it.",
    "It opens below unless there's no room, rather than on whichever side has more.",
    "Typing filters the options, rather than jumping to the first match.",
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
    {
      name: "value / setValue",
      type: "string",
      description: "The chosen option, for picking one.",
    },
    {
      name: "values / setValues",
      type: "string[]",
      description: "Given instead, for picking any number, with an option to pick all or none.",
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
  accessibility: [
    "It's a native `<select>`, so the browser keeps its keyboard support and how screen readers announce it.",
    "It's drawn by sparks where the browser supports `appearance: base-select`; elsewhere it's the browser's own select, without the filter.",
    "Arrow up from the first option moves to the filter, and Arrow down from the filter to the options.",
  ],
  dos: ["Use it for six or more options; show fewer as a Radio."],
} satisfies Doc;
