import type { Doc } from "../client/docs";

export default {
  group: "Views",
  description: "A box on a Canvas, dragged by any part of it, or moved with the arrow keys.",
  summary:
    "Use one for each item on a Canvas. Focused, or with anything in it focused, the arrow keys move it a dot at a time, or four with shift.",
  shortcuts: [
    { keys: ["←", "↑", "→", "↓"], does: "Move it a dot" },
    { keys: ["⇧", "←"], does: "Move it four dots" },
  ],
} satisfies Doc;
