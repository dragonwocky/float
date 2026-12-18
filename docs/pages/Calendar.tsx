import type { Doc } from "../client/docs";

export default {
  group: "Date and time",
  description: "A month of days, in view, to pick one day or a range from.",
  summary:
    "Use it where the days are worth seeing, e.g. beside a booking's details. For a field that opens one, use DateInput or DateRangeInput.\n\nGive it `setValue` to pick a day, or `setFrom` and `setTo` to pick a range: the first day pressed starts it, the second ends it. Its days are one Tab stop, and its week starts on the reader's first day of the week.",
  shortcuts: [
    { keys: ["←", "→", "↑", "↓"], does: "Moves a day, or a week" },
    { keys: ["Home", "End"], does: "Moves to the start or end of the week" },
    { keys: ["PageUp", "PageDown"], does: "Moves a month, or with Shift, a year" },
  ],
} satisfies Doc;
