import type { Doc } from "../client/docs";

export default {
  group: "Progress",
  description:
    "A measure within a known range, e.g. disk use or a quota, with its value beside its label.",
  summary:
    "Use it for how much of something is used or left, e.g. storage or a plan's seats, rather than how far along a task is, which is Progress; it can't be set, as a Slider can. Give it `low`, `high` and `optimum`, as a native meter, and it's green in the best range, yellow next to it and red across from it; without them, it's the accent.",
  props: [
    { name: "label", type: "string", description: "What's measured." },
    {
      name: "hideLabel",
      type: "boolean",
      description: "For screen readers only, when where it sits says what it is.",
    },
    { name: "value", type: "number", description: "The measure." },
    { name: "min", type: "number", default: "0", description: "Its lowest value." },
    { name: "max", type: "number", default: "100", description: "Its highest value." },
    {
      name: "low",
      type: "number",
      description: "Where its low range ends; below it is one range, up to `high` another.",
    },
    { name: "high", type: "number", description: "Where its high range starts." },
    {
      name: "optimum",
      type: "number",
      description: "A value in its best range, e.g. `0` when less is better; the middle otherwise.",
    },
    {
      name: "format",
      type: "(value: number) => string",
      description: 'How its value is written, e.g. "38 of 64 GB"; a percentage otherwise.',
    },
    { name: "hint", type: "string", description: "More about it, under it." },
    { name: "class", type: "Class", description: "On its wrapper." },
  ],
} satisfies Doc;
