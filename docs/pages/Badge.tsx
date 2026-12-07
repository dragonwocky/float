import type { Doc } from "../client/docs";

export default {
  group: "Status",
  description: "A short label for an item's state or kind.",
  design: [
    "12px, medium weight, and never wraps.",
    "A tone adds a coloured dot, so state isn't shown by colour alone.",
  ],
  props: [
    {
      name: "tone",
      type: '"neutral" | "info" | "success" | "warning" | "danger"',
      description: "Adds a dot in that colour.",
    },
    { name: "children", type: "JSX.Element", description: "A word or two." },
    { name: "class", type: "Class", description: "For position." },
  ],
  semantics: ["The dot is decorative: the text says the state."],
  dos: ['Say the state in words, e.g. "Running", so it\'s clear without the colour.'],
} satisfies Doc;
