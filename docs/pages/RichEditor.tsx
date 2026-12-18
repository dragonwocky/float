import type { Doc } from "../client/docs";

export default {
  description:
    "Formatted text in an Editor: headings, lists, tables, links, images and your own components.",
  summary:
    "Use it for text that's read, e.g. an email or an article. It's built on TipTap, which loads the first time it's shown.\n\nMarkdown is formatted as it's typed, e.g. `**bold**`, and `/` opens a menu of blocks to insert, filtered by what's typed after it.\n\nIts value is Comark: Markdown with components, e.g. `::callout{tone=\"info\"}`. To store TipTap's JSON instead, use `json`. To add your own components, see [Your own components](/quick-start/editors#components).",
  imports: 'import { type EditorComponents, RichEditor, type RichText } from "@dragonwocky/float";',
  unstable:
    "its menus, its dialogs and how your own components are written are still settling, and TipTap's `json` may change with it.",
} satisfies Doc;
