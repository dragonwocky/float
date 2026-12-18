import type { Doc } from "../client/docs";

export default {
  group: "Views",
  description: "Markdown, with components, drawn as float's text is.",
  summary:
    "Use it to show text people write, e.g. an article or a comment. Give it your RichEditor's `components`, so each looks the same in both.\n\nThe text needn't be trusted: scripts, styles, event handlers and HTML that isn't for formatting are dropped. A component gets only the props it declares, though it must check any address itself.",
  imports: 'import { Markdown, type EditorComponents } from "@dragonwocky/float";',
} satisfies Doc;
