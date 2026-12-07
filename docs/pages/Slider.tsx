import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "Picks a number from a range by dragging, with its value beside its label.",
  design: [
    "Its track fills with the accent colour up to the thumb, and its value shows beside its label.",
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
    { name: "min", type: "number", default: "0", description: "Its lowest value." },
    { name: "max", type: "number", default: "100", description: "Its highest value." },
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
    { name: "name", type: "string", description: "Submitted with its form." },
    { name: "disabled", type: "boolean", description: "Fades it to half." },
    { name: "class", type: "Class", description: "On its wrapper." },
  ],
  semantics: ["A native range input; a formatted value is read as written, with `aria-valuetext`."],
  dos: ["Use it where the value can be rough and seeing it change helps, e.g. volume."],
  donts: ["Don't use it for an exact number: use an Input of type number."],
} satisfies Doc;
