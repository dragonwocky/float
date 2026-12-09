import type { Doc } from "../client/docs";

export default {
  group: "Layout",
  description: "Spreads items over a surface that scrolls both ways, zooms, and can be dragged.",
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
  design: [
    "It fills a flex column: give its parent `flex flex-col` and a height.",
    "A dropped or moved item goes above the others.",
    "It opens with everything in view, at 100% or zoomed out as far as that takes; Zoom to fit returns there, and 0 to 100%.",
  ],
  semantics: [
    'A focusable `role="group"`, which scrolls with the keyboard, zooms with + and −, and resets with 0.',
    "Its controls include a reset-to-100% button and zoom buttons.",
    "Arrow keys move a focused item a dot at a time, or four with Shift; an item with nothing focusable in it is reached with Tab.",
  ],
} satisfies Doc;
