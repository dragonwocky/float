import type { Doc } from "../client/docs";

export default {
  group: "Views",
  description: "Why there's nothing to show, and what to do about it.",
  summary:
    "Use it where something has nothing in it yet, or nothing matches, e.g. in a ListEmpty or a TableEmpty, or alone on a page, as for a 404 or an error. Say why in its `title` and `description`, and give a way forward in its `actions`, e.g. a Button that adds the first.",
} satisfies Doc;
