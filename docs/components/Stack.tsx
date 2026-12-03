import type { Doc } from "../src/docs";

export default {
  group: "Layout and type",
  description: "Lays things out down or across, spaced by how closely they're related.",
  enforces: [
    "Spacing comes from four steps, by relationship rather than size: `related`, `default`, `group` and `section`.",
    "Related things sit closer together than the groups around them.",
    "Space across reads as smaller than the same space down, so horizontal gaps are a step larger.",
    "A horizontal stack wraps, with its rows spaced as a vertical stack of the same gap, so it never overflows.",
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
      name: "verticalBelow",
      type: '"sm" | "md" | "lg"',
      description:
        "Horizontal only: runs down instead, its children stretched, when its container is narrower than this. For side-by-side fields or cards that shouldn't sit side by side when squeezed. Containers are Page, Modal and anything with `@container`.",
    },
    { name: "class", type: "Class", description: "Recommended for size and position only." },
  ],
  accessibility: [
    "It's a `<div>` with no role, so it adds nothing for screen readers. Use List for a list.",
    "Visual order follows the order in the code, so keyboard focus moves the way it reads.",
  ],
  dos: [
    "Pick the gap by how related things are, and let the step set the size.",
    "Let a horizontal stack wrap; use `verticalBelow` only when wrapped items would look uneven.",
  ],
  donts: ["Don't add margins to what's in a Stack to tune the spacing."],
} satisfies Doc;
