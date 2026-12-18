import type { Doc } from "../client/docs";

export default {
  group: "Views",
  description: "A block of code, highlighted, with a button to copy it.",
  summary:
    "Use it to show code to read or copy, e.g. a snippet in docs or a generated config. Give it a `diff` to compare two versions, and `warnings` to point out lines. Put several in a Frame for a tab each, or one in an Editor beside what's edited.",
  imports: 'import { Code, type Warning, type Mark } from "@dragonwocky/float";',
} satisfies Doc;
