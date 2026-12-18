import type { Doc } from "../client/docs";

export default {
  description: "A page a Title is under, linked before its heading.",
  summary: "Give a Title them as `parents`, outermost first.",
  imports: 'import type { Crumb } from "@dragonwocky/float";',
} satisfies Doc;
