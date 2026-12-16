import type { Doc } from "../client/docs";

export default {
  group: "Layout",
  description:
    "A box that scrolls, with thin bars drawn over its edge, shown while it's hovered or scrolled.",
  summary:
    "Use it for anything that scrolls: nothing in float scrolls without one, from the Page and the Sidebar to a Table or a Select's options, and the browser's own bars aren't styled. Give it a height, or a max height to grow until then. Its bars can be dragged, or clicked to page.",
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
    {
      name: "class",
      type: "Class",
      description: "Its size, e.g. `h-72`, or `max-h-72` to grow until then; and its edge.",
    },
    {
      name: "viewport",
      type: "Class",
      description: "On what scrolls, e.g. snapping or scroll padding.",
    },
    {
      name: "content",
      type: "Class",
      description: "Around what's in it, at least as tall as it, e.g. its padding or layout.",
    },
    {
      name: "ref",
      type: "(el: HTMLDivElement) => void",
      description:
        "What scrolls, to scroll it. Other attributes, e.g. `role` or `onScroll`, go on it too.",
    },
  ],
} satisfies Doc;
