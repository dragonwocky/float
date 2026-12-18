import type { Doc } from "../client/docs";

export default {
  group: "Lists and tables",
  description: "Points in prose, in no particular order, set as Text is.",
  summary:
    "Use it in prose for points in no particular order; use Numbered for steps to be done in order, and a List for rows of things. It spaces itself from the heading or paragraph above it, so keep it out of a Stack.",
  props: [
    {
      name: "children",
      type: "JSX.Element[]",
      description:
        'Its points, as an array between braces: `{["One", <>Two</>]}`. Each is phrasing content, as in Text.',
    },
    { name: "class", type: "Class", description: "For position only." },
  ],
} satisfies Doc;
