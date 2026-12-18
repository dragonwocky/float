import type { Doc } from "../client/docs";

export default {
  group: "Lists and tables",
  description: "Steps in prose, numbered in the order they're done, set as Text is.",
  summary:
    "Use it in prose for steps to be done in order; use Bulleted for points in no particular order. It spaces itself from the heading or paragraph above it, so keep it out of a Stack.",
  props: [
    {
      name: "children",
      type: "JSX.Element[]",
      description:
        'Its steps, as an array between braces: `{["One", <>Two</>]}`. Each is phrasing content, as in Text.',
    },
    { name: "class", type: "Class", description: "For position only." },
  ],
} satisfies Doc;
