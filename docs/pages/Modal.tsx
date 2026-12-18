import type { Doc } from "../client/docs";

export default {
  group: "Overlays",
  description: "A popup over the page, of any size, which blocks the page until it's closed.",
  summary:
    "Use it for what must hold attention until it's closed, e.g. a list of shortcuts or a preview; use a Dialog for a form. It's as big as what's in it, up to the window, as a column: put what may not fit in a ScrollArea, which shrinks to fit and scrolls. Pad it with `pad`, as a Surface, and give it a size with `class`. Open and close it with its `open` prop.",
} satisfies Doc;
