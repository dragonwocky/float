import type { Doc } from "../client/docs";

export default {
  group: "Date and time",
  description: "A field that opens a Calendar to choose one day.",
  summary: "Use it to choose one day, e.g. a due date; use DateRangeInput for a span of days.",
  imports: 'import { DateInput } from "@dragonwocky/float";',
  props: [
    { name: "label", type: "string", description: 'What the field is for, e.g. "Due".' },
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
      name: "hint",
      type: "string",
      description: "How to choose, under it, kept with an error.",
    },
    { name: "error", type: "string", description: "What's wrong, under its hint." },
    {
      name: "value",
      type: "string",
      description:
        "The day, as YYYY-MM-DD, or the day and time, as YYYY-MM-DDTHH:MM, once a time's chosen with `time`.",
    },
    {
      name: "setValue",
      type: "(value: string | undefined) => void",
      description: "Called with the day picked, or undefined when cleared.",
    },
    {
      name: "time",
      type: "boolean",
      default: "false",
      description:
        "A TimeInput under the Calendar, to choose a time on the day too; left empty, it's all day, and the value is the day alone.",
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
