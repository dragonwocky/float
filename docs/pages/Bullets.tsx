import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description: "Points in prose, in no particular order, set as Text is.",
  design: ["14px text, as Text's, with lines capped at a readable length and quieter bullets."],
  props: [
    {
      name: "children",
      type: "JSX.Element[]",
      description:
        'Its points, as an array between braces: `{["One", <>Two</>]}`. Each is phrasing content, as in Text.',
    },
    { name: "class", type: "Class", description: "For position only." },
  ],
  semantics: ["A `<ul>`, so its count is read."],
  dos: ["Use Numbers instead for steps that have to be done in order."],
  donts: ["Don't use it for rows of things to act on; that's a List."],
} satisfies Doc;
