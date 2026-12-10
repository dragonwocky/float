import type { Doc } from "../client/docs";

export default {
  group: "Navigation",
  description: "Views of one thing, one at a time, without leaving the page.",
  design: [
    "One row, which scrolls when the tabs don't fit.",
    "Panels are kept once opened, so switching back is instant; a skeleton shows while one's first drawn.",
    "In forced colours mode the selected tab is underlined.",
    "A link's #id opens the tab with that id, e.g. /settings#billing; choosing one puts its id in the address, so a reload keeps it. Give each tab an id that's unique on its page.",
  ],
  props: [
    { name: "label", type: "string", description: "What the tabs are views of." },
    {
      name: "tabs",
      type: "{ id, label, content, skeleton? }[]",
      description:
        "Each tab, which a link opens with its #id, its panel's content, and what shows while that loads.",
    },
    { name: "class", type: "Class", description: "For size and position." },
  ],
  semantics: [
    "A `tablist`: arrow keys, Home and End move between tabs, selecting as they go.",
    'Hidden panels are `hidden="until-found"`, so find in page opens their tab.',
  ],
  donts: ["Don't use tabs to move between pages: use links."],
} satisfies Doc;
