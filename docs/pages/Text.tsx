import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description: "A paragraph of content, at the size all content is set in.",
  design: [
    '14px; 12px with `size="small"`, for metadata, and 16px with `size="large"`, for what a page is for.',
    "`<strong>` is medium weight, never bold.",
    "Lines are capped at a readable length.",
    "`Inline` takes the same props as Text, for text within a line, where a paragraph can't go, e.g. an error beside a toolbar's buttons. Unsized, it's the size around it.",
  ],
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
  dos: [
    "After changing the palette, check on Theming that tones other than the default keep 4.5:1 contrast.",
    "Use `muted` for supporting text under a heading or in an empty state.",
  ],
  donts: [
    "Don't put a Text inside a button, link or label: a paragraph can't go there. Use `Inline`.",
    'Don\'t use `size="small"` for content people need to read.',
  ],
} satisfies Doc;
