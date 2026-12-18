import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description: "A paragraph of content, at the size all content is set in.",
  summary:
    'Use it for paragraphs: `muted` for supporting text, e.g. under a heading or in an empty state; `size="small"` for metadata, never for what people need to read; and `size="large"` for what a page is for. In a button, link or label, where a paragraph can\'t go, use `Inline`.\n\nAfter changing the palette, check on Theming that its tones keep 4.5:1 contrast.',
} satisfies Doc;
