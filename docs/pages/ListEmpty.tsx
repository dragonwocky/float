import type { Doc } from "../client/docs";

export default {
  group: "Layout",
  description: "What a List shows in place of its rows when it has none.",
  summary:
    "Use it as a List's only child when there's nothing in it, to say why, and what to do about it, e.g. a Button that adds the first.",
  props: [{ name: "children", type: "JSX.Element", description: "Why it's empty." }],
} satisfies Doc;
