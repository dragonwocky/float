import type { Doc } from "../client/docs";

export default {
  group: "Date and time",
  description: "A field that opens a Calendar to choose a range of days.",
  summary:
    "Use it to choose a span of days, e.g. a booking or a report's period: the first day pressed starts it, and the second ends it.",
  imports: 'import { DateRangeInput } from "@dragonwocky/float";',
} satisfies Doc;
