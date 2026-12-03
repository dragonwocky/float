import type { Doc } from "../src/docs";

export default {
  group: "Navigation",
  description: "The top of every page: its heading, where it sits, and its actions.",
  enforces: [
    "It's the same height with actions as without, so titles don't move between pages.",
    "It sets the document's title, before the site's name.",
  ],
  props: [
    { name: "title", type: "string", description: "The page's name." },
    {
      name: "parent",
      type: "{ label, href }",
      description: "The page it's under, linked before it.",
    },
    { name: "children", type: "JSX.Element", description: "The page's actions, on the right." },
    { name: "class", type: "Class", description: "For position." },
  ],
  accessibility: [
    "Its title is the page's `<h1>`, and its parent is in a breadcrumb `<nav>`.",
    "After following a link, focus moves to the heading, so screen readers start from the new page.",
  ],
} satisfies Doc;
