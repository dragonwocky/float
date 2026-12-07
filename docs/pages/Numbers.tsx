import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description: "Steps in prose, to be done in order, set as Text is.",
  design: [
    "14px text, as Text's, with lines capped at a readable length and quieter numbers that line up.",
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
  semantics: ["An `<ol>`, so its count and each step's number are read."],
  dos: ["Start each step with what to do."],
  donts: ["Don't number points whose order doesn't matter; that's Bullets."],
} satisfies Doc;
