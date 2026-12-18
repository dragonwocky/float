import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "A field for text that may run to several lines.",
  summary:
    "Use it for text that may run to several lines, e.g. a description or a message; it grows as it's typed into, up to a limit. Use Input for one line, and an Editor for code or formatted text.",
} satisfies Doc;
