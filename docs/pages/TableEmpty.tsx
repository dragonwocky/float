import type { Doc } from "../client/docs";

export default {
  group: "Layout",
  description: "What a Table shows in place of its rows when it has none.",
  summary:
    "Use it as a Table's child, to say why there are no rows, and what to do about it, e.g. a Button that adds the first. It spans every column, and only pads what you give it, so lay that out as you would anywhere. Without one, a Table says there's nothing to show.",
  props: [
    {
      name: "children",
      type: "JSX.Element",
      default: '"Nothing to show."',
      description: "Why it's empty.",
    },
  ],
} satisfies Doc;
