import type { Doc } from "../client/docs";

export default {
  group: "Editors",
  description:
    "Formatted text in an Editor, with headings, lists, links, images and your own components.",
  summary:
    "Use it as an Editor's child, for what's read as text, e.g. an email or an article. It's TipTap, drawn as float's text is and loaded when it's first shown. Its value is text in Comark, which is Markdown with components, or TipTap's JSON. Markdown typed into it is formatted, e.g. `**bold**`, and `/` at a line's start or after a space opens a menu of what the line can be or have put in it, filtered by what's typed after it. A component is written as `::callout{tone=\"info\"}` around its children, or `:merge-field{field=\"name\"}` in a line. Double-click one, or press Enter on it, to change its props. Given the current version to `merge`, its changes are resolved as code, as in a CodeEditor.",
  imports: 'import { type EditorComponents, RichEditor, type RichText } from "@dragonwocky/float";',
} satisfies Doc;
