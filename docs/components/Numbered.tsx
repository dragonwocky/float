import type { Doc } from "../src/docs";

export default {
  group: "Typography",
  description: "Steps in prose, to be done in order, set as Text is.",
  enforces: [
    "Its text is 14px, as Text's is, with lines capped at a readable length.",
    "Its numbers are quieter than its text, and line up.",
  ],
  props: [
    {
      name: "children",
      type: "JSX.Element[]",
      description:
        'Its steps, as an array between braces: `{["One", <>Two</>]}`. Each is phrasing content, as in Text.',
    },
    { name: "class", type: "Class", description: "For position only." },
  ],
  accessibility: [
    "It's an `<ol>`, so its count and each step's number are read, and items are moved through as a list.",
  ],
  dos: ["Start each step with what to do."],
  donts: ["Don't number points whose order doesn't matter; that's Bulleted."],
} satisfies Doc;
