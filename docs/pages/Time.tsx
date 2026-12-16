import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "A field for a time of day, typed or picked.",
  summary:
    "Use it for a time of day, e.g. when a report is sent; use Input with `datetime-local` for a moment on a given day. It's typed a part at a time, hours then minutes, with the arrow keys or digits, in the reader's own 12 or 24 hour clock; its button opens the browser's list. Its value is always 24 hour, as HH:MM.",
  imports: 'import { Time } from "@dragonwocky/float";',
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
      description: "Called with the time, or undefined when it's cleared or only part typed.",
    },
    {
      name: "min",
      type: "string",
      description: "The earliest it takes, as HH:MM; earlier is an error once it's left.",
    },
    {
      name: "max",
      type: "string",
      description: "The latest it takes, as HH:MM; later is an error once it's left.",
    },
    {
      name: "step",
      type: "number",
      description: "Minutes between the times it takes, e.g. 15; others are an error.",
    },
    { name: "name", type: "string", description: "Its name in a submitted form." },
    { name: "required", type: "boolean", default: "false", description: "It can't be empty." },
    { name: "disabled", type: "boolean", default: "false", description: "It can't be changed." },
    { name: "class", type: "Class", description: "For width and position." },
  ],
} satisfies Doc;
