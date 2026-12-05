import type { Doc } from "../src/docs";

export default {
  group: "Typography",
  description: "A list in prose, e.g. points or steps, set as Text is.",
  enforces: [
    "Its text is 14px, as Text's is, with lines capped at a readable length.",
    "Its bullets and numbers are quieter than its text, and numbers line up.",
  ],
  props: [
    {
      name: "children",
      type: "JSX.Element[]",
      description:
        'Its points, as an array between braces: `{["One", <>Two</>]}`. Each is phrasing content, as in Text.',
    },
    { name: "numbered", type: "boolean", description: "Numbered, for steps in order." },
    { name: "class", type: "Class", description: "For position only." },
  ],
  accessibility: [
    "It's a `<ul>`, or an `<ol>` when numbered, so its count is read and items are moved through as a list.",
  ],
  dos: ["Number steps that have to be done in order."],
  donts: ["Don't use it for rows of things to act on; that's a List."],
} satisfies Doc;
