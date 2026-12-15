import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description: "Steps in prose, to be done in order, set as Text is.",
  summary:
    "Use it in prose for steps to be done in order; use Bullets when the order doesn't matter. It spaces itself from the heading or paragraph above it, so keep it out of a Stack.",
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
