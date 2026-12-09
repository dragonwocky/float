import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "A field that opens a calendar to choose a range of days.",
  imports: 'import { DateRange } from "@dragonwocky/float";',
  design: [
    "The first day pressed starts the range; the second ends it and closes the calendar.",
    "A range needs both ends: closing the calendar before the second is picked clears its start.",
    "A second range replaces the first, and its field's clear button removes it.",
    "The two ends are accented, and the days between are tinted.",
    "The range is one band: only its outer ends are rounded, and the days in between meet square.",
    "While choosing the end, the days up to the one hovered, or focused, are tinted too.",
    "It opens beside its field, flipping to stay on screen, as a Menu does.",
  ],
  props: [
    { name: "label", type: "string", description: 'What the field is for, e.g. "Dates".' },
    {
      name: "hideLabel",
      type: "boolean",
      default: "false",
      description: "Visually hide the label when the field's purpose is clear from its context.",
    },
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
    { name: "class", type: "Class", description: "For position." },
  ],
  semantics: [
    "Its field has a dialog popup named by its label; each day is a button named by its full date.",
    'The chosen ends are `aria-pressed`, and today is `aria-current="date"`.',
  ],
  dos: ["Keep both ends, so the range can be cleared back to nothing."],
} satisfies Doc;
