import type { Doc } from "../src/docs";

export default {
  group: "Navigation",
  description: "Views of one thing, one at a time, without leaving the page.",
  enforces: [
    "Tabs stay on one row, which scrolls when they don't fit.",
    "The selected tab doesn't change size, so the row never shifts.",
    "A panel's skeleton shows while it's first drawn, and panels are kept once opened, so switching back is instant.",
  ],
  props: [
    { name: "label", type: "string", description: "What the tabs are views of." },
    {
      name: "tabs",
      type: "{ id, label, content, skeleton? }[]",
      description: "Each tab, its panel's content, and what shows while that loads.",
    },
    { name: "class", type: "Class", description: "For size and position." },
  ],
  accessibility: [
    "It's a `tablist`: Tab reaches the selected tab, and Arrow left and right, Home and End move between tabs, selecting as they go.",
    'Hidden panels are `hidden="until-found"`, so find in page searches them and opens their tab.',
    "In forced colours mode the selected tab is underlined, as its background is dropped.",
  ],
  donts: ["Don't use tabs to move between pages: use links."],
} satisfies Doc;
