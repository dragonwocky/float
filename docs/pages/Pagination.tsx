import type { Doc } from "../client/docs";

export default {
  group: "Navigation",
  description: "Moves between the pages of a table or list.",
  design: [
    "The first, last and nearby pages are shown, with a gap where the rest are.",
    "Nothing is shown while there's only one page.",
  ],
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
  semantics: ["A `<nav>` named by its label.", 'The page shown has `aria-current="page"`.'],
  dos: ["Start again from the first page when a filter or the page size changes."],
} satisfies Doc;
