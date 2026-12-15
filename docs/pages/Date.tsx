import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "A field that opens a Calendar to choose one day.",
  summary: "Use it to choose one day, e.g. a due date; use DateRange for a span of days.",
  imports: 'import { Date } from "@dragonwocky/float";',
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
} satisfies Doc;
