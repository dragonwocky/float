import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "A field that opens a calendar to choose one day.",
  imports: 'import { Date } from "@dragonwocky/float";',
  design: [
    "The chosen day is accented; pressing another moves it there and closes the calendar.",
    "Once one is chosen, its chevron becomes a button that clears it.",
    "It opens beside its field, flipping to stay on screen, as a Menu does.",
    "Its calendar is the same as DateRange's.",
  ],
  props: [
    { name: "label", type: "string", description: 'What the field is for, e.g. "Due".' },
    {
      name: "value",
      type: "string",
      description: "The day, as YYYY-MM-DD.",
    },
    {
      name: "setValue",
      type: "(value: string | undefined) => void",
      description: "Called with the day picked, or undefined when cleared.",
    },
    { name: "class", type: "Class", description: "For position." },
  ],
  semantics: [
    "Its field has a dialog popup named by its label; each day is a button named by its full date.",
    'The chosen day is `aria-pressed`, and today is `aria-current="date"`.',
  ],
  dos: ["Use DateRange for a span of days; this is for one."],
} satisfies Doc;
