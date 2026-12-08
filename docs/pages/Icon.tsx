import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description: "Sizes an icon to its text, and centres it on the text's first line.",
  design: [
    "The size of its text, and a line tall, so it centres on the first line beside it.",
    "Drawn in its text's colour, so it keeps its contrast, and never shrinks.",
  ],
  props: [
    {
      name: "label",
      type: "string",
      description:
        "What the icon means, for an icon that isn't explained by text beside it. Unset, it's decorative.",
    },
    {
      name: "children",
      type: "JSX.Element",
      description: "An `<svg>` icon, e.g. from `@lucide/solid`.",
    },
    {
      name: "tone",
      type: '"muted" | "subtle" | "accent" | "info" | "success" | "warning" | "danger"',
      description:
        "Its colour, as Text's tones, info, success and warning; without one, it's the colour of the text around it.",
    },
    { name: "class", type: "Class", description: "Recommended for position only." },
  ],
  semantics: [
    "Hidden from screen readers, as the text beside it says what it means; with a `label`, it's an image named by it.",
  ],
  donts: ["Don't label an icon that sits beside text saying the same thing: it's read twice."],
} satisfies Doc;
