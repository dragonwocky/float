import type { Doc } from "../client/docs";

export default {
  group: "Layout",
  description: "Why there's nothing to show, and what to do about it.",
  summary:
    "Use it where something has nothing in it yet, or nothing matches, e.g. in a ListEmpty or a TableEmpty, or alone on a page. Say why in its `title` and `description`, and give a way forward in its `actions`, e.g. a Button that adds the first.",
  props: [
    { name: "title", type: "string", description: 'What\'s empty, e.g. "No documents yet".' },
    {
      name: "icon",
      type: "JSX.Element",
      description: "An icon for what's empty, on a filled tile above the title.",
    },
    { name: "description", type: "JSX.Element", description: "Why, and what will show here." },
    {
      name: "actions",
      type: "JSX.Element",
      description: "A way forward, e.g. a Button that adds the first; in a row, under the text.",
    },
    { name: "class", type: "Class", description: "On the column it's laid out in." },
  ],
} satisfies Doc;
