import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description: "A heading at one of three levels, which is the element it renders.",
  summary:
    "Use it for a page's outline. The Title is the page's `<h1>`, so start at level 2 and skip no levels. Write headings in sentence case, capitalising only the first word and names, and put each in a Stack with what it introduces.",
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
} satisfies Doc;
