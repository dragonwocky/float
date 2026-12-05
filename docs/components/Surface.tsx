import type { Doc } from "../src/docs";

export default {
  group: "Layout",
  description: "A card on the page, or an overlay above it.",
  imports: 'import Surface, { Inner } from "sparks/Surface";',
  enforces: [
    "A card has a border; an overlay has a ring and a shadow. Nothing has both, which would blur its edge.",
    "A card in a card drops its border and background, so surfaces never stack.",
    "Its text is 14px, as in the components drawn on surfaces.",
    "An `Inner`'s corners are the surface's radius less its padding and border, so they're concentric with it.",
  ],
  props: [
    {
      name: "overlay",
      type: "boolean",
      default: "false",
      description: "Above the page, as a dialog, menu or tooltip is.",
    },
    {
      name: "pad",
      type: '"none" | "tight" | "normal" | "loose"',
      default: '"none"',
      description: "Its padding, which the inner radius is worked out from.",
    },
    { name: "class", type: "Class", description: "For size and position only." },
    {
      name: "Inner",
      type: "{ selected?, class? }",
      description:
        "Content inside it, padded, with concentric corners; `selected` draws it as chosen.",
    },
  ],
  accessibility: [
    "It's a `<div>`: List, Table, Menu, Modal and Tooltip draw their own surfaces as the element each needs.",
    "Its border and ring are drawn in the border colour, so a card stays distinct in forced colours mode.",
  ],
  donts: ["Don't put a card in a card: group with spacing or a heading instead."],
} satisfies Doc;
