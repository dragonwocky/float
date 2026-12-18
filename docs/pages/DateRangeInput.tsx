import type { Doc } from "../client/docs";

export default {
  group: "Date and time",
  description: "A field that opens a Calendar to choose a range of days.",
  summary:
    "Use it to choose a span of days, e.g. a booking or a report's period: the first day pressed starts it, and the second ends it.",
  imports: 'import { DateRangeInput } from "@dragonwocky/float";',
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
      description: "How to choose, under it, kept with an error.",
    },
    { name: "error", type: "string", description: "What's wrong, under its hint." },
    {
      name: "from",
      type: "string",
      description:
        "The first day, as YYYY-MM-DD, or its day and time, as YYYY-MM-DDTHH:MM, once a time's chosen with `time`.",
    },
    {
      name: "to",
      type: "string",
      description:
        "The last day, as YYYY-MM-DD, or its day and time, as YYYY-MM-DDTHH:MM, once a time's chosen with `time`.",
    },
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
      name: "time",
      type: "boolean",
      default: "false",
      description:
        "A start and an end TimeInput under the Calendar, to choose a time on each day too; left empty, an end is all of its day, and its value is the day alone. On one day, it's all day until both times are set, and the end can't be before the start.",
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
