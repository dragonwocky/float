import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description: "The top of every page: its heading, under the pages it's in, and its actions.",
  design: [
    "As tall with actions as without, so titles don't move between pages.",
    "It sets the document's title from its trail, e.g. \"Report – Finance – Documents\", before the site's name; only the first on a page does.",
    "A long trail wraps between steps.",
  ],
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
  semantics: [
    'Its title is the page\'s `<h1>`; a trail is an ordered list in a `<nav>` named Breadcrumbs, ending with the `<h1>`, `aria-current="page"`.',
    "After following a link, focus moves to the heading.",
  ],
} satisfies Doc;
