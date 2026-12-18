import type { Doc } from "../client/docs";

export default {
  group: "Editors",
  description: "Code in an Editor, highlighted as it's typed.",
  summary:
    "Use it in an Editor for text written as it is, e.g. a config, or the source of formatted text. It can point out warnings.\n\nGiven the current version as `merge`, e.g. the saved one, it shows each change in `value` to keep or drop, and its form can't be saved until all are resolved. To only show changes, use Code's `diff`.",
  imports: 'import { CodeEditor, type Mark, type Warning } from "@dragonwocky/float";',
} satisfies Doc;
