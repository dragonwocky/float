import type { Doc } from "../client/docs";

export default {
  group: "Layout",
  description:
    "A box that scrolls, with thin bars drawn over its edge, shown while it's hovered or scrolled.",
  summary:
    "Use it for a box of its own size that scrolls inside a page, e.g. a long list in a card, where a bar beside what's in it would narrow it, or always showing would be noisy. Its bars can be dragged, or clicked to page. Elsewhere, the browser's own bars are already thin, with a rounded thumb.",
  props: [
    { name: "children", type: "JSX.Element", description: "What scrolls." },
    {
      name: "orientation",
      type: '"vertical" | "horizontal" | "both"',
      default: '"vertical"',
      description: "Which way it scrolls.",
    },
    {
      name: "show",
      type: '"hover" | "always"',
      default: '"hover"',
      description: "Whether its bars show only while it's hovered, focused or scrolled.",
    },
    {
      name: "label",
      type: "string",
      description:
        "Names it, and makes it a stop for Tab, so it can be scrolled with keys when nothing in it can be focused.",
    },
    { name: "class", type: "Class", description: "Its size, e.g. `h-72`." },
  ],
} satisfies Doc;
