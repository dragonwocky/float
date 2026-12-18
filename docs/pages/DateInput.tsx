import type { Doc } from "../client/docs";

export default {
  description: "A field that opens a Calendar to choose one day.",
  summary: "Use it to choose one day, e.g. a due date; use DateRangeInput for a span of days.",
  imports: 'import { DateInput } from "@dragonwocky/float";',
} satisfies Doc;
