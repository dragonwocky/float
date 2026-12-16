import type { Doc } from "../client/docs";

export default {
  group: "Layout",
  description: "A line across, between groups of things.",
  summary:
    "Use it between groups that belong together but are distinct, e.g. a Menu's items, where it runs edge to edge. Elsewhere, prefer space, e.g. a Stack's gap, or a heading.",
  props: [{ name: "class", type: "Class", description: "For spacing, e.g. `my-4`." }],
} satisfies Doc;
