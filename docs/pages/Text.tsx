import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description: "A paragraph of content, at the size all content is set in.",
  summary:
    'Use it for paragraphs of content: `muted` for supporting text under a heading or in an empty state, `size="small"` for metadata but never for what people need to read, and `size="large"` for what a page is for. In a button, link or label, where a paragraph can\'t go, use `Inline`. After changing the palette, check on Theming that its tones keep 4.5:1 contrast.',
} satisfies Doc;
