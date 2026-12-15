import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description: "The top of every page: its heading, under the pages it's in, and its actions.",
  summary:
    "Use it at the top of every page, for its heading, the trail of pages it's in, and its actions. It sets the document's title from its trail.",
  props: [
    { name: "title", type: "string", description: "The page's name." },
    {
      name: "parents",
      type: "{ label, href }[]",
      description: "The pages it's under, outermost first, linked before it as breadcrumbs.",
    },
    {
      name: "description",
      type: "JSX.Element",
      description: "What the page is for, in a sentence or two, under its heading.",
    },
    {
      name: "children",
      type: "JSX.Element",
      description: "The page's actions, side by side on the right.",
    },
    { name: "class", type: "Class", description: "For position." },
  ],
} satisfies Doc;
