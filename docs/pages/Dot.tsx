import type { Doc } from "../client/docs";

export default {
  group: "Status",
  description: "A coloured dot for a state, beside text that says it, or labelled.",
  imports: 'import { Dot, type Tone } from "@dragonwocky/sparks";',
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
  ],
  semantics: [
    "Hidden from screen readers, so the text beside it must say the state; with a `label`, it's an image named by it.",
  ],
  donts: ["Don't show state by its colour alone, without a label or text."],
} satisfies Doc;
