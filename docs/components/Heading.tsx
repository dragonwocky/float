import type { Doc } from "../src/docs";

export default {
  group: "Typography",
  description: "A heading at one of three levels, which is the element it renders.",
  enforces: [
    "Levels 2 and 3 are 18px and 16px, medium, set apart from 14px text by size and colour rather than weight.",
    "Levels 2 and 3 sit closer to what they head than to what's before them.",
    "Lines are balanced, so a wrapped heading doesn't leave one word on its own.",
  ],
  props: [
    {
      name: "level",
      type: "1 | 2 | 3",
      description: "`<h1>` to `<h3>`. A page's `<h1>` is given by Title, which places it.",
    },
    { name: "children", type: "JSX.Element", description: "The heading, in sentence case." },
    {
      name: "id",
      type: "string",
      description: "To link to it with a `#hash`, from this page or another.",
    },
    {
      name: "class",
      type: "Class",
      description:
        "Recommended for position only: its size and weight are what keep headings consistent.",
    },
  ],
  accessibility: [
    "Screen reader users move between headings to skim a page, so levels follow the outline: one `<h1>` per page, then `<h2>` for its sections and `<h3>` within them, without skipping.",
    "The level is the element, so it can't be chosen for its look.",
  ],
  dos: ["Write headings in sentence case, capitalising only the first word and names."],
  donts: ["Don't skip a level to get a smaller heading."],
} satisfies Doc;
