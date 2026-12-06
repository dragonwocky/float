import type { Doc } from "../src/docs";

export default {
  group: "Typography",
  description: "The top of every page: its heading, under the pages it's in, and its actions.",
  enforces: [
    "It's the same height with actions as without, so titles don't move between pages.",
    "Its description is a step larger than body text and muted, so it reads first without being taken for the page's content.",
    "It sets the document's title from its trail, e.g. \"Quarterly report – 2026 – Finance – Documents\", before the site's name. Only the first on a page does.",
    "A trail too long for one line wraps between steps, and only the title itself wraps inside, so it's never cut off.",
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
    { name: "children", type: "JSX.Element", description: "The page's actions, on the right." },
    { name: "class", type: "Class", description: "For position." },
  ],
  accessibility: [
    'Its title is the page\'s `<h1>`. Under other pages, the trail is an ordered list in a `<nav>` named Breadcrumbs, ending with the `<h1>`, whose link is `aria-current="page"`.',
    "The chevrons between steps are hidden from screen readers.",
    "After following a link, focus moves to the heading, so screen readers start from the new page.",
  ],
} satisfies Doc;
