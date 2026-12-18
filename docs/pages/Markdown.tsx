import type { Doc } from "../client/docs";

export default {
  group: "Views",
  description: "Markdown, with components, drawn as float's text is.",
  summary:
    "Use it to show text that people write, e.g. an article or a comment, in a RichEditor or as Markdown. Its `components` are the same as a RichEditor's, so each is described once and looks the same in both. The text needn't be trusted: scripts, styles and event handlers are left out, as is any HTML that isn't for text, and a component is given only the props it says it has, though it must check an address it's given itself.",
  imports: 'import { Markdown, type EditorComponents } from "@dragonwocky/float";',
} satisfies Doc;
