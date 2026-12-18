import type { Doc } from "../client/docs";

export default {
  group: "Views",
  description: "Files to read in one frame, on a tab each.",
  summary:
    "Use it to show files that go together, e.g. a compose file and its Caddyfile. Its children are Codes, and Views of anything else, e.g. a Markdown of one. Use an Editor, which takes the same children, for any that are edited, Tabs for parts of a page, and a Surface with a `title` for a card with a description.",
} satisfies Doc;
