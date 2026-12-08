import type { Doc } from "../client/docs";

export default {
  group: "Layout",
  description: "A card on the page, or an overlay above it.",
  imports: 'import { Surface, Inner } from "@dragonwocky/sparks";',
  design: [
    "A card has a border; an overlay has a ring and a shadow; never both.",
    "A card in a card drops its border and background.",
    "An `Inner`'s corners are concentric with it.",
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
  donts: ["Don't put a card in a card: group with spacing or a heading instead."],
} satisfies Doc;
