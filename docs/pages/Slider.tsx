import type { Doc } from "../client/docs";

export default {
  group: "Choices",
  description: "Picks a number from a range by dragging, with its value beside its label.",
  summary:
    'Use it to pick a number where its place in a range matters more than its exact value, e.g. a volume; use an Input with `type="number"` for an exact one. To show a number rather than set it, use Progress or a Meter, which are drawn as its track.',
} satisfies Doc;
