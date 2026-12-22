import type { Doc } from "../client/docs";

export default {
  description: "A message about a page or section, shown in place for as long as it's true.",
  summary:
    "Use it for what stays true until something changes, e.g. a read-only page or a failed sync, with a `tone` for how much it matters; use a toast for what just happened, or a `large` one, `live`, where it's read from further away, e.g. a scanner's result. A Table, List, Code, Frame or Editor in it runs to its edges.",
  imports: 'import { Notice, type Tone } from "@dragonwocky/float";',
} satisfies Doc;
