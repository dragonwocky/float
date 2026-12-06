import type { Doc } from "../src/docs";

export default {
  group: "Typography",
  description: "A paragraph of content, at the size all content is set in.",
  enforces: [
    'Content is 14px; 12px is only for metadata, with `size="small"`, and 16px only for what a page is for, as Title\'s `description`, with `size="large"`.',
    "Emphasis is medium weight, never bold: `<strong>` inside it is styled so.",
    "Inline code is 0.9em, so it sits with the text around it.",
    "Lines are capped at a readable length, and wrapped to avoid a last word on its own.",
  ],
  props: [
    {
      name: "tone",
      type: '"muted" | "subtle" | "accent" | "success" | "warning" | "danger"',
      description: "Its colour. Unset, it's the colour around it.",
    },
    {
      name: "size",
      type: '"small" | "large"',
      description:
        "12px, for metadata such as timestamps and counts; 16px, for what a page is for, under its title.",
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
  accessibility: [
    "It's always a `<p>`, so screen readers announce it as a paragraph. Text that isn't a paragraph, such as a button's label, is inside that component instead.",
    "Use `<strong>` for emphasis that changes the meaning, not to make text look heavier.",
    "Tones other than the default need at least 4.5:1 contrast with what's behind them: check them on Theming after changing the palette.",
  ],
  dos: ["Use `muted` for supporting text under a heading or in an empty state."],
  donts: [
    "Don't put a Text inside a button, link or label: a paragraph can't go there.",
    'Don\'t use `size="small"` for content people need to read.',
  ],
} satisfies Doc;
