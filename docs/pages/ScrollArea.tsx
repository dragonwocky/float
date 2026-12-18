import type { Doc } from "../client/docs";

export default {
  group: "Layout",
  description:
    "A box that scrolls, with thin bars drawn over its edge, shown while it's hovered or scrolled.",
  summary:
    "Use it for anything that scrolls: nothing in float scrolls without one, from the Page and the Sidebar to a Table or a Select's options, and the browser's own bars aren't styled. Give it a height, or a max height to grow until then. Its bars can be dragged, or clicked to page.",
} satisfies Doc;
