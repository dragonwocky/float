import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "Fields with a row of actions, which waits for what's submitted to be saved.",
  summary:
    "Use it around fields with a row of actions, e.g. Save and Cancel: `onSubmit` can wait for what's submitted to be saved, and its actions can't be pressed again until it is. Space what's in it with Stacks, as in its example.",
} satisfies Doc;
