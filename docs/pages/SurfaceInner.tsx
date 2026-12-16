import type { Doc } from "../client/docs";

export default {
  group: "Layout",
  description: "Content inside a Surface, padded, with corners concentric with its.",
  summary:
    "Use it for an item inside a Surface, e.g. an option in a card, so its corners follow the Surface's at any padding.",
  props: [
    { name: "selected", type: "boolean", description: "Drawn as chosen." },
    { name: "children", type: "JSX.Element", description: "What's in it." },
    { name: "class", type: "Class", description: "On it." },
  ],
} satisfies Doc;
