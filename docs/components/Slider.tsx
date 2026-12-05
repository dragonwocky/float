import type { Doc } from "../src/docs";

export default {
  group: "Forms",
  description: "Picks a number from a range by dragging, with its value beside its label.",
  enforces: [
    "Its track fills in the accent colour up to the thumb.",
    "Its value is shown beside its label, written as it's formatted.",
  ],
  props: [
    { name: "label", type: "string", description: "What's being set." },
    {
      name: "hideLabel",
      type: "boolean",
      description: "For screen readers only, when where it sits says what it is.",
    },
    { name: "value", type: "number", description: "Its value." },
    {
      name: "setValue",
      type: "(value: number) => void",
      description: "Called as it's dragged.",
    },
    { name: "min / max", type: "number", default: "0 / 100", description: "Its range." },
    { name: "step", type: "number", default: "1", description: "What it moves by." },
    {
      name: "format",
      type: "(value: number) => string",
      description: 'How its value is written, e.g. as "40%".',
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
    { name: "name, disabled", type: "", description: "As on `<input>`." },
    { name: "class", type: "Class", description: "On its wrapper." },
  ],
  accessibility: [
    "It's a native range input, so arrow keys, Page Up and Down, and Home and End move it.",
    "A formatted value is read out as written, with `aria-valuetext`.",
    "In forced colours mode it's drawn by the system, so it stays visible.",
  ],
  dos: ["Use it where the value can be rough and seeing it change helps, e.g. volume."],
  donts: ["Don't use it for an exact number: use an Input of type number."],
} satisfies Doc;
