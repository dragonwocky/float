import type { Doc } from "../client/docs";

export default {
  group: "Overlays",
  description: "A popup over the page, of any size, which blocks the page until it's closed.",
  summary:
    "Use it for what must hold attention until it's closed, e.g. a list of shortcuts or a preview. For a form, use a Dialog.\n\nIt's a column as big as what's in it, up to the window: put what may not fit in a ScrollArea, which shrinks to fit and scrolls. Pad it with `pad`, size it with `class`, and open and close it with `open`.",
} satisfies Doc;
