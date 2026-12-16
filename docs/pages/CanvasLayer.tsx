import type { Doc } from "../client/docs";

export default {
  group: "Layout",
  description: "A box on a Canvas, dragged by any part of it, or moved with the arrow keys.",
  summary:
    "Use one for each item on a Canvas. Focused, or with anything in it focused, the arrow keys move it a dot at a time, or four with shift.",
  shortcuts: [
    { keys: ["←", "↑", "→", "↓"], does: "Move it a dot" },
    { keys: ["⇧", "←"], does: "Move it four dots" },
  ],
  props: [
    { name: "id", type: "string", description: "Its box's `id`, in the Canvas's `boxes`." },
    { name: "children", type: "JSX.Element", description: "What's on it." },
    { name: "class", type: "Class", description: "Its look, e.g. a card." },
  ],
} satisfies Doc;
