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
    "A dropped or moved layer goes above the others.",
  ],
  accessibility: [
    "It scrolls with the keyboard, and zooms with its buttons.",
    "An item, or anything in it, focused, the arrow keys move it a dot at a time, or four with Shift; it's raised above the rest and kept in view. An item with nothing to focus in it is reached with Tab itself.",
    "Where items sit is for looks, so put anything else they offer in their content.",
  ],
} satisfies Doc;
