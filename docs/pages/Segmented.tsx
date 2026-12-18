import type { Doc } from "../client/docs";

export default {
  group: "Choices",
  description: "Picks one of two to four short options, as a row of buttons.",
  summary:
    "Use it for a choice of two to four short options that changes a view at once, e.g. a chart's period. Use Radios for more options or longer labels, and Tabs to switch between panels of content.",
  imports: 'import { Segmented, type SegmentedOption } from "@dragonwocky/float";',
} satisfies Doc;
