import type { Doc } from "../client/docs";

export default {
  group: "Navigation",
  description: "Moves between the pages of a table or list.",
  summary:
    "Use it under a table or list that shows one page of many. It shows nothing while there's only one page.",
  props: [
    {
      name: "label",
      type: "string",
      description: 'Names what it pages through, e.g. "Activity pages".',
    },
    { name: "page", type: "number", description: "The page shown, from 1." },
    { name: "pages", type: "number", description: "How many there are." },
    {
      name: "setPage",
      type: "(page: number) => void",
      description: "Called with the page to show.",
    },
    {
      name: "previous, next",
      type: "string",
      default: '"Previous page", "Next page"',
      description: 'The arrows\' labels, e.g. "Newer changes".',
    },
    { name: "class", type: "Class", description: "For position." },
  ],
} satisfies Doc;
