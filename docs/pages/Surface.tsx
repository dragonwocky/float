import type { Doc } from "../client/docs";

export default {
  group: "Views",
  description: "A card on the page, or an overlay above it.",
  summary:
    "Use it as a card for a group of content on the page, or as an overlay above it, e.g. a popover. A card in a card drops its own border and background. For files, or anything that could have more than one tab, use a Frame, whose header is drawn the same.",
  imports: 'import { Surface } from "@dragonwocky/float";',
} satisfies Doc;
