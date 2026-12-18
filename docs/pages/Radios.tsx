import type { Doc } from "../client/docs";

export default {
  group: "Choices",
  description: "Picks one of a few options, all in view.",
  summary:
    "Use it for two to five options, all in view, when only one can be picked; use Select for more, and Segmented for a short choice that changes a view at once. Give an option a `description` when its label needs one.",
  imports: 'import { Radios, type RadioOption } from "@dragonwocky/float";',
} satisfies Doc;
