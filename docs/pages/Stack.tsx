import type { Doc } from "../client/docs";

export default {
  group: "Layout",
  description: "Lays things out down or across, spaced by how closely they're related.",
  summary:
    "Use it to lay components out down or across. Pick its gap by how related things are (`related`, `default`, `group` or `section`) and let that set the size: components have no margins, so the gap is all the space between them. Let a horizontal stack wrap, using `breakpoint` only when wrapped items would look uneven, and set `wrap` to false when a line must stay one line. Keep Bullets and Numbers out of one, as they space themselves.",
  props: [
    {
      name: "orientation",
      type: '"vertical" | "horizontal"',
      default: '"vertical"',
      description: "Down or across.",
    },
    {
      name: "gap",
      type: '"related" | "default" | "group" | "section"',
      default: '"default"',
      description: "How closely what's in it is related.",
    },
    {
      name: "align",
      type: '"start" | "center" | "end" | "baseline" | "stretch"',
      description: "Alignment across it. A horizontal stack's is `center` unless set.",
    },
    {
      name: "justify",
      type: '"between" | "end"',
      description: "Horizontal only: pushes things apart, or to the end.",
    },
    {
      name: "wrap",
      type: "boolean",
      default: "true",
      description:
        "Horizontal only: `false` keeps it on one line, shrinking what can shrink, e.g. a table cell's details.",
    },
    {
      name: "breakpoint",
      type: '"none" | "sm" | "md" | "lg"',
      default: '"none"',
      description:
        "Horizontal only: runs down instead, its children stretched, when its container is narrower than this; `none` keeps it across. For side-by-side fields or cards that shouldn't sit side by side when squeezed. Containers are Page, Dialog and anything with `@container`.",
    },
    { name: "class", type: "Class", description: "Recommended for size and position only." },
  ],
} satisfies Doc;
