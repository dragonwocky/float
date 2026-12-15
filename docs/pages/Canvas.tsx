import type { Doc } from "../client/docs";

export default {
  group: "Layout",
  description: "Spreads items over a surface that scrolls both ways, zooms, and can be dragged.",
  summary:
    "Use it for items placed freely in two dimensions, e.g. a board or a diagram: it scrolls, zooms, and opens with everything in view. It fills a flex column, so give its parent `flex flex-col` and a height.",
  imports: 'import { Canvas, Layer } from "@dragonwocky/float";',
  props: [
    { name: "label", type: "string", description: "What it shows." },
    {
      name: "boxes",
      type: "{ id, width, height }[]",
      description: "Each item's size, which it places without overlaps.",
    },
    {
      name: "moved",
      type: "Record<string, { x, y }>",
      description: "Where items have been dragged to, to keep.",
    },
    { name: "setMoved", type: "(moved) => void", description: "Called when one is moved." },
    {
      name: "children",
      type: "JSX.Element",
      description: "`Layer`s, one for each box, by `id`.",
    },
    { name: "class", type: "Class", description: "For size and position." },
  ],
} satisfies Doc;
