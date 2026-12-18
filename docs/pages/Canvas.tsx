import type { Doc } from "../client/docs";

export default {
  group: "Views",
  description: "Spreads items over a surface that scrolls both ways, zooms, and can be dragged.",
  summary:
    "Use it for items placed freely in two dimensions, e.g. a board or a diagram: it scrolls, zooms, and opens with everything in view. It fills a flex column, so give its parent `flex flex-col` and a height, or put it in a Page with `fill`, as [in this demo](/canvas/full-page).",
  imports: 'import { Canvas } from "@dragonwocky/float";',
} satisfies Doc;
