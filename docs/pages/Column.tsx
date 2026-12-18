import type { Doc } from "../client/docs";

export default {
  description: "A Table's column: its heading, and each row's cell in it.",
  summary:
    "Give a Table an array of them as `columns`, in the order they're shown. A `key` keeps a Sort pointing at it when its label changes.",
  imports: 'import type { Column } from "@dragonwocky/float";',
} satisfies Doc;
