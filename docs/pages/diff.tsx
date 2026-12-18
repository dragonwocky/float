import type { Doc } from "../client/docs";

export default {
  group: "Utilities",
  description: "A diff or a merge, e.g. git's, as each file's two versions.",
  summary:
    "Use it to show a diff from elsewhere, e.g. a pull request's, as `<Code value={incoming} diff={current} />`, or to resolve one, as `<CodeEditor value={incoming} merge={current} />`.\n\nIt needs whole files, so a diff with full context, e.g. `git diff -U99999`. One that leaves lines out between or before its hunks throws, rather than giving part of a file, as do a merge's combined diff and a binary file. A change without text, e.g. a rename, is left out.",
  imports: 'import { splitDiff, type Split } from "@dragonwocky/float";',
  exports: [
    {
      name: "splitDiff",
      type: "(patch: string) => { path?: string; current: string; incoming: string }[]",
      description:
        "Each file in it, in order, with its path, without git's `a/` and `b/`: `current`, as it was, and `incoming`, with the changes. A new file's `current` and a deleted one's `incoming` are empty.",
    },
  ],
} satisfies Doc;
