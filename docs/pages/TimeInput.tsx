import type { Doc } from "../client/docs";

export default {
  group: "Date and time",
  description: "A field for a time of day, typed or picked.",
  summary:
    "Use it for a time of day, e.g. when a report is sent. For a moment on a given day, use DateInput with `time`.\n\nIt's always 24-hour HH:MM, whatever the reader's clock, so what's shown is what's stored. Type it, as 09:30, 0930, 930 or 9:30, written out in full once it's left, or pick it from its button's list.",
  imports: 'import { TimeInput } from "@dragonwocky/float";',
} satisfies Doc;
