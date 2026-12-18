import type { Doc } from "../client/docs";

export default {
  group: "Layout",
  description: "A box kept to a ratio of width to height as it's resized, e.g. 16:9.",
  summary:
    "Use it for a picture, video or map whose space should be kept before it loads, so the page doesn't jump. What's in it fills it, and a picture or video is cropped to it rather than stretched.",
} satisfies Doc;
