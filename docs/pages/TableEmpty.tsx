import type { Doc } from "../client/docs";

export default {
  group: "Lists and tables",
  description: "What a Table shows in place of its rows when it has none.",
  summary:
    "Use it as a Table's child, to say why there are no rows, and what to do about it, e.g. a Button that adds the first. It spans every column, and only pads what you give it, e.g. an Empty. Without one, a Table says there's nothing to show.",
} satisfies Doc;
