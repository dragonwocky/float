import type { Doc } from "../client/docs";

export default {
  group: "Layout",
  description: "A card on the page, or an overlay above it.",
  summary:
    "Use it as a card for a group of content on the page, or as an overlay above it, e.g. a popover. A card in a card drops its own border and background.",
  imports: 'import { Surface, Inner } from "@dragonwocky/float";',
  props: [
    {
      name: "overlay",
      type: "boolean",
      default: "false",
      description: "Above the page, as a dialog, menu or tooltip is.",
    },
    {
      name: "inverse",
      type: "boolean",
      default: "false",
      description:
        "In the other colour scheme, e.g. dark on a light page, with everything in it drawn to match.",
    },
    {
      name: "pad",
      type: '"none" | "tight" | "normal" | "loose"',
      default: '"none"',
      description: "Its padding, which the inner radius is worked out from.",
    },
    {
      name: "title",
      type: "string",
      description:
        "A header above what's in it, ruled off, e.g. to frame a demo; `pad` then pads what's below it.",
    },
    {
      name: "description",
      type: "JSX.Element",
      description: "A muted note beside the `title`.",
    },
    {
      name: "actions",
      type: "JSX.Element",
      description: "At the end of the `title`'s header, e.g. small Buttons for what's in it.",
    },
    { name: "class", type: "Class", description: "For size and position only." },
    {
      name: "Inner",
      type: "{ selected?, class? }",
      description:
        "Content inside it, padded, with concentric corners; `selected` draws it as chosen.",
    },
  ],
} satisfies Doc;
