import type { Doc } from "../client/docs";

export default {
  group: "Status",
  description: "A short label for an item's state or kind.",
  summary:
    "Use it for an item's state or kind, e.g. in a table's row or beside a title, with a `tone` for a state.",
  props: [
    {
      name: "tone",
      type: '"neutral" | "info" | "success" | "warning" | "danger"',
      description: "Adds a dot in that colour.",
    },
    { name: "children", type: "JSX.Element", description: "A word or two." },
    {
      name: "href",
      type: "string",
      description: "Makes it a link, e.g. to a list of everything with that label.",
    },
    { name: "class", type: "Class", description: "For position." },
  ],
} satisfies Doc;
