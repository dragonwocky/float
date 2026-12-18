import type { Doc } from "../client/docs";

export default {
  description: "A stretch of code to underline and explain, in a Code or CodeEditor.",
  summary:
    "Pass them as `errors`, `warnings` or `infos`, which are drawn in red, yellow and blue, and listed under the code.",
  imports: 'import type { Warning } from "@dragonwocky/float";',
} satisfies Doc;
