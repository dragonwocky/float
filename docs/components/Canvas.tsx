import type { Doc } from "../src/docs";

export default {
  group: "Layout",
  description: "Spreads items over a surface that scrolls both ways, zooms, and can be dragged.",
  imports: 'import Canvas, { Layer } from "sparks/Canvas";',
  props: [
    { name: "label", type: "string", description: "What it shows." },
    {
      name: "boxes",
      type: "{ id, width, height }[]",
      description: "Each item's size, which it places without overlaps.",
    },
    {
      name: "moved / setMoved",
      type: "Record<string, { x, y }>",
      description: "Where items have been dragged to, to keep.",
    },
    {
      name: "children",
      type: "JSX.Element",
      description: "`Layer`s, one for each box, by `id`.",
    },
    { name: "class", type: "Class", description: "For size and position." },
  ],
  enforces: [
    "It fills a flex column, so give its parent `flex flex-col` and a height.",
    "A dropped layer moves above the others.",
  ],
  accessibility: [
    "It scrolls with the keyboard, and zooms with its buttons.",
    "Items are moved only with a pointer: where they sit is for looks, so put anything else they offer in their content.",
  ],
} satisfies Doc;
