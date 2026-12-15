import type { Doc } from "../client/docs";

export default {
  group: "Status",
  description:
    "A coloured dot for a state, beside text that says it, or labelled, or on the corner of what it marks.",
  summary:
    "Use it for a state, beside text that says it, e.g. online or failing, or on the corner of what it marks, given as its children. With no text beside it, give it a `label`.",
  imports: 'import { Dot, type Tone } from "@dragonwocky/float";',
  props: [
    {
      name: "tone",
      type: '"neutral" | "info" | "success" | "warning" | "danger"',
      description: "Its colour.",
    },
    {
      name: "label",
      type: "string",
      description: "What it means, when there's no text beside it. Shown on hover too.",
    },
    { name: "class", type: "Class", description: "For position." },
    {
      name: "children",
      type: "JSX.Element",
      description:
        "What it marks, e.g. an avatar: it sits on their bottom-right corner, ringed in `fl-raised`, and hovering any of them shows its label.",
    },
  ],
} satisfies Doc;
