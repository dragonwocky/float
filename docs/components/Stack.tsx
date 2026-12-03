import type { Doc } from "../src/docs";

export default {
  group: "Layout and type",
  description:
    "Lays things out down (`Stack`) or across (`Inline`), spaced by how closely they're related.",
  imports: 'import Stack, { Inline } from "sparks/Stack";',
  enforces: [
    "Spacing comes from four steps, by relationship rather than size: `related`, `default`, `group` and `section`.",
    "Related things sit closer together than the groups around them.",
    "Space across reads as smaller than the same space down, so Inline's gaps are a step larger than Stack's.",
    "Inline wraps, with its rows spaced as a Stack of the same gap.",
  ],
  props: [
    {
      name: "gap",
      type: '"related" | "default" | "group" | "section"',
      default: '"default"',
      description: "How closely what's in it is related.",
    },
    {
      name: "align",
      type: '"start" | "center" | "end" | "baseline" | "stretch"',
      description: "Alignment across it. Inline's is `center` unless set.",
    },
    {
      name: "justify",
      type: '"between" | "end"',
      description: "Inline only: pushes things apart, or to the end.",
    },
    { name: "class", type: "Class", description: "For size and position only." },
  ],
  accessibility: [
    "It's a `<div>` with no role, so it adds nothing for screen readers. Use List for a list.",
    "Visual order follows the order in the code, so keyboard focus moves the way it reads.",
  ],
  dos: ["Pick the gap by how related things are, and let the step set the size."],
  donts: ["Don't add margins to what's in a Stack to tune the spacing."],
} satisfies Doc;
