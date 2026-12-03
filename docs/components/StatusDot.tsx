import type { Doc } from "../src/docs";

export default {
  group: "Status",
  description: "A coloured dot for a state, beside text that says it, or labelled.",
  imports: 'import StatusDot, { type Tone } from "sparks/StatusDot";',
  props: [
    {
      name: "tone",
      type: '"neutral" | "accent" | "success" | "warning" | "danger"',
      description: "Its colour.",
    },
    {
      name: "label",
      type: "string",
      description: "What it means, when there's no text beside it. Shown on hover too.",
    },
    { name: "class", type: "Class", description: "For position." },
  ],
  accessibility: [
    "Without a label it's hidden from screen readers, so the text beside it must say the state.",
    "With one, it's an image named by the label.",
  ],
  donts: ["Don't show state by its colour alone, without a label or text."],
} satisfies Doc;
