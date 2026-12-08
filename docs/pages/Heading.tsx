import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description: "A heading at one of three levels, which is the element it renders.",
  design: [
    "Levels 2 and 3 are 18px and 16px, medium weight, set apart from text by size and colour.",
    "It has no margins: put it in a Stack with what it introduces, and that in a wider-gapped Stack with what's around it.",
    "Lines are balanced, so a wrapped heading doesn't leave a word on its own.",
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
  semantics: [
    "The level is the element, `<h1>` to `<h3>`: screen reader users skim by headings, so follow the outline, with one `<h1>` per page and no skipped levels.",
  ],
  dos: [
    "Write headings in sentence case, capitalising only the first word and names.",
    "Stack a heading with what it introduces, at the `default` gap, and a level 2 heading from the level 3 under it at `group`; before Bullets or Numbers, use a `<section>` or `<div>` instead, as they space themselves.",
  ],
  donts: ["Don't skip a level to get a smaller heading."],
} satisfies Doc;
