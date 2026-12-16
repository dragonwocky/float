import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description: "Points in prose, set as Text is: bulleted, or numbered as steps.",
  summary:
    "Use it in prose for points in no particular order, or, `ordered`, for steps to be done in order. It spaces itself from the heading or paragraph above it, so keep it out of a Stack.",
  props: [
    {
      name: "children",
      type: "JSX.Element[]",
      description:
        'Its points, as an array between braces: `{["One", <>Two</>]}`. Each is phrasing content, as in Text.',
    },
    { name: "ordered", type: "boolean", description: "Numbers them, as steps." },
    { name: "class", type: "Class", description: "For position only." },
  ],
} satisfies Doc;
