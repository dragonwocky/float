import type { Doc } from "../client/docs";

export default {
  description: "What a toast says beside its message, and how long it stays.",
  summary: "Pass it as the second argument to `toast`, or the third to `toast.promise`.",
  imports: 'import type { ToastOptions } from "@dragonwocky/float";',
} satisfies Doc;
