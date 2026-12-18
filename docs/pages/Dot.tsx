import type { Doc } from "../client/docs";

export default {
  group: "Status",
  description:
    "A coloured dot for a state, beside text that says it, or labelled, or on the corner of what it marks.",
  summary:
    "Use it for a state, beside text that says it, e.g. online or failing, or on the corner of what it marks, given as its children. With no text beside it, give it a `label`.",
  imports: 'import { Dot, type Tone } from "@dragonwocky/float";',
} satisfies Doc;
