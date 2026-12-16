import type { Doc } from "../client/docs";

export default {
  group: "Layout",
  description: "What a List shows in place of its rows when it has none.",
  summary:
    "Use it as a List's child when there's nothing in it, to say why, and what to do about it, e.g. a Button that adds the first. It only pads and places what you give it, so lay that out as you would anywhere, e.g. in a Stack. Without one, an empty List says there's nothing to show.",
  props: [
    {
      name: "children",
      type: "JSX.Element",
      default: '"Nothing to show."',
      description: "Why it's empty.",
    },
  ],
} satisfies Doc;
