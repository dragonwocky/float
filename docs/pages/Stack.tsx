import type { Doc } from "../client/docs";

export default {
  group: "Layout",
  description: "Lays things out down or across, spaced by how closely they're related.",
  design: [
    "Four gaps, by relationship rather than size: `related`, `default`, `group` and `section`.",
    "Horizontal gaps are a step larger, as space across reads smaller than the same space down.",
    "Components have no margins around them, so a Stack's gap is all the space between them; except Bullets and Numbers, which space themselves after a heading or paragraph, and Page, which keeps its margin in the Shell.",
    "A horizontal stack wraps, its rows spaced as a vertical stack's. Text at its end fills the rest of its row, so it wraps beside an icon rather than dropping below.",
    "Set `wrap` to false when a line must stay one line, e.g. a value beside its label, and let what can shrink truncate.",
  ],
  props: [
    {
      name: "direction",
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
        "Horizontal only: runs down instead, its children stretched, when its container is narrower than this; `none` keeps it across. For side-by-side fields or cards that shouldn't sit side by side when squeezed. Containers are Page, Modal and anything with `@container`.",
    },
    { name: "class", type: "Class", description: "Recommended for size and position only." },
  ],
  semantics: ["A `<div>` with no role: use List for a list."],
  dos: [
    "Pick the gap by how related things are, and let the step set the size.",
    "Keep Bullets and Numbers, with the heading or paragraph above them, out of a Stack, in a `<section>` or `<div>`.",
    "Let a horizontal stack wrap; use `breakpoint` only when wrapped items would look uneven.",
  ],
  donts: ["Don't add margins to what's in a Stack to tune the spacing."],
} satisfies Doc;
