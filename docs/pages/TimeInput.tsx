import type { Doc } from "../client/docs";

export default {
  group: "Date and time",
  description: "A field for a time of day, typed or picked.",
  summary:
    "Use it for a time of day, e.g. when a report is sent; use DateInput with `time` for a moment on a given day. It's always in 24 hours, as HH:MM, whatever the reader's clock, so what's shown is what's stored. It's typed, as 09:30, or 0930, 930 or 9:30, which are written out in full once it's left, or picked from its button's list of times.",
  imports: 'import { TimeInput } from "@dragonwocky/float";',
} satisfies Doc;
