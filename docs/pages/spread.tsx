import type { Doc } from "../client/docs";

export default {
  group: "Utilities",
  description: "Places boxes around a point without overlapping, e.g. new cards on a Canvas.",
  imports: 'import { spread, type Box, type Point } from "sparks";',
  props: [
    {
      name: "spread",
      type: "(boxes: Box[], placed: Record<string, Point>, gap: number) => Record<string, Point>",
      description:
        "Every box's top left corner: those placed stay put, and the rest go along a spiral out from 0, 0, largest first, to the first place each fits.",
    },
    { name: "Box", type: "{ id, width, height }", description: "What's placed." },
    { name: "Point", type: "{ x, y }", description: "A box's top left corner." },
  ],
} satisfies Doc;
