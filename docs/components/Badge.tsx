import type { Doc } from "../src/docs";

export default {
  group: "Status",
  description: "A short label for an item's state or kind.",
  enforces: [
    "It's 12px and medium weight, and never wraps.",
    "A tone adds a coloured dot, so state is shown by more than the text's colour.",
    "It grows with its text, so it fits larger text sizes.",
  ],
  props: [
    {
      name: "tone",
      type: '"neutral" | "accent" | "success" | "warning" | "danger"',
      description: "Adds a dot in that colour.",
    },
    { name: "children", type: "JSX.Element", description: "A word or two." },
    { name: "class", type: "Class", description: "For position." },
  ],
  accessibility: ["Its text is read as it is; the dot is decorative, as the text says the state."],
  dos: ['Say the state in words, e.g. "Running", so it\'s clear without the colour.'],
} satisfies Doc;
