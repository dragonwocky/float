import type { Doc } from "../client/docs";

export default {
  group: "Date and time",
  description: "A field for a time of day, typed or picked.",
  summary:
    "Use it for a time of day, e.g. when a report is sent; use DateInput with `time` for a moment on a given day. It's always in 24 hours, as HH:MM, whatever the reader's clock, so what's shown is what's stored. It's typed, as 09:30, or 0930, 930 or 9:30, which are written out in full once it's left, or picked from its button's list of times.",
  imports: 'import { TimeInput } from "@dragonwocky/float";',
  props: [
    { name: "label", type: "string", description: 'What the time is for, e.g. "Send at".' },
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
    { name: "hint", type: "string", description: "How to choose, under it, kept with an error." },
    { name: "error", type: "string", description: "What's wrong, under its hint." },
    { name: "value", type: "string", description: "The time, as HH:MM, in 24 hours." },
    {
      name: "setValue",
      type: "(value: string | undefined) => void",
      description:
        "Called with the time once it's whole and within its limits, or undefined when it's cleared; a time it doesn't take is kept, as an error, until it's changed, or its limits change to take it.",
    },
    {
      name: "min",
      type: "string",
      description: "The earliest it takes, as HH:MM; earlier is an error, and isn't set.",
    },
    {
      name: "max",
      type: "string",
      description: "The latest it takes, as HH:MM; later is an error, and isn't set.",
    },
    {
      name: "step",
      type: "number",
      description:
        "Minutes between the times it takes, from `min`, e.g. 15; others are an error, and aren't set. Its list is every step, or every half hour without one.",
    },
    {
      name: "placeholder",
      type: "string",
      default: '"HH:MM"',
      description: 'Shown while it\'s empty, e.g. what empty means, as "All day".',
    },
    { name: "name", type: "string", description: "Its name in a submitted form." },
    { name: "required", type: "boolean", default: "false", description: "It can't be empty." },
    { name: "disabled", type: "boolean", default: "false", description: "It can't be changed." },
    { name: "class", type: "Class", description: "For width and position." },
  ],
} satisfies Doc;
