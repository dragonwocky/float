import type { Doc } from "../client/docs";

export default {
  group: "Navigation",
  description: "What a Palette shows when nothing matches what's typed.",
  summary:
    "Use it as a Palette's child, e.g. with a link to ask for what's missing. It only pads what you give it, so style that as you would anywhere, e.g. in a small, muted Text. Without one, a Palette says there are no results.",
  props: [
    {
      name: "children",
      type: "JSX.Element",
      default: '"No results."',
      description: "Why nothing matches.",
    },
  ],
} satisfies Doc;
