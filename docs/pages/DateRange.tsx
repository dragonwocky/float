import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "A field that opens a Calendar to choose a range of days.",
  summary:
    "Use it to choose a span of days, e.g. a booking or a report's period: the first day pressed starts it, and the second ends it.",
  imports: 'import { DateRange } from "@dragonwocky/float";',
  props: [
    { name: "label", type: "string", description: 'What the field is for, e.g. "Dates".' },
    {
      name: "hideLabel",
      type: "boolean",
      default: "false",
      description: "Visually hide the label when the field's purpose is clear from its context.",
    },
    {
      name: "optional",
      type: "boolean",
      default: "false",
      description:
        'Says it can be left empty, with "Optional" after the label; mark the fewer of required and optional fields.',
    },
    {
      name: "hint",
      type: "string",
      description: "How to choose, under it until there's an error.",
    },
    { name: "error", type: "string", description: "What's wrong, under it in place of the hint." },
    {
      name: "from",
      type: "string",
      description: "The first day, as YYYY-MM-DD.",
    },
    { name: "to", type: "string", description: "The last day, as YYYY-MM-DD." },
    {
      name: "setFrom",
      type: "(from: string | undefined) => void",
      description: "Called with the day picked, or undefined when cleared.",
    },
    {
      name: "setTo",
      type: "(to: string | undefined) => void",
      description: "Called with the day picked, or undefined when cleared.",
    },
    {
      name: "min",
      type: "string",
      description: "The first day that can be picked, as YYYY-MM-DD; days before it are disabled.",
    },
    {
      name: "max",
      type: "string",
      description: "The last day that can be picked, as YYYY-MM-DD; days after it are disabled.",
    },
    { name: "class", type: "Class", description: "For position." },
  ],
} satisfies Doc;
