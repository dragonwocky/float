import type { Doc } from "../client/docs";

export default {
  group: "Utilities",
  description: "A file with git's conflict markers as its two versions.",
  summary:
    "Use it to resolve a merge or a rebase's conflicts in a CodeEditor, as `<CodeEditor value={incoming} merge={current} />`, which shows them as they were, or to compare its sides in a Code's `diff`. Labelled markers, e.g. `<<<<<<< HEAD`, are read as bare ones, and a diff3 base, after `|||||||`, is left out.",
  imports: 'import { splitMerge, type Split } from "@dragonwocky/float";',
  exports: [
    {
      name: "splitMerge",
      type: "(merged: string) => { current: string; incoming: string }",
      description:
        "The file with each change's current side, above `=======`, in `current`, and its incoming side, below it, in `incoming`. A change that isn't closed by `>>>>>>>` throws.",
    },
  ],
} satisfies Doc;
