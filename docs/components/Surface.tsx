import type { Doc } from "../src/docs";

export default {
  group: "Layout and type",
  description: "A card on the page, or an overlay above it.",
  imports: 'import Surface, { surfaceClass } from "sparks/Surface";',
  enforces: [
    "A card has a border; an overlay has a ring and a shadow. Nothing has both, which would blur its edge.",
    "A card in a card drops its border and background, so surfaces never stack.",
    "Children round their corners with `rounded-(--sp-inner)`, which is the surface's radius less its padding and border, so corners are concentric.",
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
  ],
  accessibility: [
    "It's a `<div>`. For another element, e.g. a `<ul>` or a popover, put `surfaceClass({ overlay, pad })` in its class.",
    "Its border and ring are drawn in the border colour, so a card stays distinct in forced colours mode.",
  ],
  donts: ["Don't put a card in a card: group with spacing or a heading instead."],
} satisfies Doc;
