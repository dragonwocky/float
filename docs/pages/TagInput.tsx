import type { Doc } from "../client/docs";

export default {
  group: "Choices",
  description: "Short values, typed in or picked from suggestions, and shown as tags.",
  summary:
    "Use it for short values kept as tags, e.g. labels or email addresses, typed in or picked from `suggestions`; make it `strict` to allow only suggestions. Enter or a comma adds what's typed, and a pasted list is split on its commas.",
} satisfies Doc;
