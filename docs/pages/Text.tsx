import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description: "A paragraph of content, at the size all content is set in.",
  summary:
    'Use it for paragraphs of content: `muted` for supporting text under a heading or in an empty state, `size="small"` for metadata but never for what people need to read, and `size="large"` for what a page is for. In a button, link or label, where a paragraph can\'t go, use `Inline`. After changing the palette, check on Theming that its tones keep 4.5:1 contrast.',
  props: [
    {
      name: "tone",
      type: '"muted" | "subtle" | "accent" | "info" | "success" | "warning" | "danger"',
      description: "Its colour. Unset, it's the colour around it.",
    },
    {
      name: "size",
      type: '"small" | "large"',
      description:
        "12px, for metadata such as timestamps and counts; 16px, for what a page is for, under its title.",
    },
    {
      name: "alert",
      type: "boolean",
      description:
        'Read out as it appears, by `role="alert"`: for an error shown after something fails, e.g. with `tone="danger"`.',
    },
    {
      name: "children",
      type: "JSX.Element",
      description: "Phrasing content: text, `<strong>`, `<code>`, `<small>` and Link.",
    },
    {
      name: "class",
      type: "Class",
      description:
        "Recommended for size and position only: its size and colour are what keep text consistent.",
    },
  ],
} satisfies Doc;
