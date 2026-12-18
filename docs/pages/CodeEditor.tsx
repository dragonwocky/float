import type { Doc } from "../client/docs";

export default {
  group: "Editors",
  description: "Code in an Editor, highlighted as it's typed.",
  summary:
    "Use it as an Editor's child, for what's written as it is, e.g. a config, or the source of formatted text. It can have warnings pointed out, and given the current version to `merge`, e.g. the one saved, it shows each change in its value, the incoming, to keep the current or incoming side of, and can't be saved by its form until they're resolved. To show changes to read, as + and − lines, use Code's `diff`.",
  imports: 'import { CodeEditor, type Mark, type Warning } from "@dragonwocky/float";',
} satisfies Doc;
