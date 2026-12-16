import type { Doc } from "../client/docs";

export default {
  group: "Layout",
  description: "A box kept to a ratio of width to height as it's resized, e.g. 16:9.",
  summary:
    "Use it for a picture, video or map whose space should be kept before it loads, so the page doesn't jump. What's in it fills it, and a picture or video is cropped to it rather than stretched.",
  props: [
    {
      name: "ratio",
      type: "number",
      description: "Its width over its height, e.g. `16 / 9`, or `1` for a square.",
    },
    { name: "children", type: "JSX.Element", description: "What fills it, e.g. an `img`." },
    { name: "class", type: "Class", description: "Its width and corners, e.g. `w-64 rounded-lg`." },
  ],
} satisfies Doc;
