import type { Doc } from "../client/docs";

export default {
  description: "A stretch of code to colour as a token type, over its language's own.",
  summary:
    "Return them from a Code's or CodeEditor's `marks`, e.g. to colour variables the language doesn't know.",
  imports: 'import type { Mark } from "@dragonwocky/float";',
} satisfies Doc;
