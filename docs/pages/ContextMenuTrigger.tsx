import type { Doc } from "../client/docs";

export default {
  group: "Actions",
  description: "What's right-clicked to open a ContextMenu.",
  summary:
    "Use it first in a ContextMenu, around what it's for, e.g. a row or a card. Make that focusable, so the context menu key and Shift+F10 open it too.",
  props: [
    { name: "children", type: "JSX.Element", description: "What's right-clicked, e.g. a row." },
    { name: "class", type: "Class", description: "On its wrapper, which otherwise isn't drawn." },
  ],
} satisfies Doc;
