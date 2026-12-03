import type { Doc } from "../src/docs";

export default {
  group: "Forms",
  description: "Names a field, above it. Input, Select and Textarea include one.",
  enforces: ["It's 12px and medium weight, and sits closer to its field than to the field before."],
  props: [
    { name: "for", type: "string", description: "The field's `id`." },
    { name: "children", type: "JSX.Element", description: "The field's name." },
    { name: "class", type: "Class", description: "e.g. `sr-only` to hide it but keep it read." },
  ],
  accessibility: ["It's a `<label>`, so it names its field and clicking it focuses the field."],
} satisfies Doc;
