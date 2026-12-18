import type { Doc } from "../client/docs";

export default {
  group: "Date and time",
  description: "A month of days, in view, to pick one day or a range from.",
  summary:
    "Use it where the days themselves are worth seeing, e.g. beside a booking's details; use DateInput or DateRangeInput for a field that opens one. Give it `setValue` to pick one day, or `setFrom` and `setTo` to pick a range: the first day pressed starts it, and the second ends it. Its days are one stop for Tab, and its week starts on the day it does where it's read.",
  shortcuts: [
    { keys: ["←", "→", "↑", "↓"], does: "Moves a day, or a week" },
    { keys: ["Home", "End"], does: "Moves to the start or end of the week" },
    { keys: ["PageUp", "PageDown"], does: "Moves a month, or with Shift, a year" },
  ],
} satisfies Doc;
