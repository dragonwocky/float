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
  props: [
    { name: "label", type: "string", description: "What's being picked, for screen readers." },
    { name: "value", type: "string", description: "The day picked, as YYYY-MM-DD." },
    {
      name: "setValue",
      type: "(value: string) => void",
      description: "Called with the day pressed.",
    },
    { name: "from", type: "string", description: "The range's first day, as YYYY-MM-DD." },
    { name: "to", type: "string", description: "The range's last day, as YYYY-MM-DD." },
    {
      name: "setFrom",
      type: "(from: string | undefined) => void",
      description: "Given, it picks a range: called with the first day pressed.",
    },
    {
      name: "setTo",
      type: "(to: string | undefined) => void",
      description: "Called with the second day pressed, or undefined as a new range starts.",
    },
    {
      name: "min",
      type: "string",
      description: "The first day that can be picked, as YYYY-MM-DD; days before it are disabled.",
    },
    {
      name: "max",
      type: "string",
      description: "The last day that can be picked, as YYYY-MM-DD; days after it are disabled.",
    },
    { name: "class", type: "Class", description: "For size and position; it's 256px wide." },
  ],
} satisfies Doc;
