import type { Doc } from "../client/docs";

export default {
  group: "Layout",
  description: "Lays things out down or across, spaced by how closely they're related.",
  summary:
    "Use it to lay components out down or across. Pick its gap by how related things are (`related`, `default`, `group` or `section`) and let that set the size: components have no margins, so the gap is all the space between them. Let a horizontal stack wrap, using `responsive` only when wrapped items would look uneven, and set `wrap` to false when a line must stay one line. Keep Bulleted and Numbered out of one, as they space themselves.",
} satisfies Doc;
