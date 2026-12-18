import type { Doc } from "../client/docs";

export default {
  description: "A schema's fields, each the field float has for its type.",
  summary:
    "Use it in a Form or Dialog, which owns their actions and saving, for fields set by data, e.g. a content collection's. Check the value with `check` from [schema](/utilities/schema), and pass what it finds as `errors`.\n\nWhat needs a function is given by the field's path, so the schema stays JSON: a choice's `options`, a text field's own `validate`, and your own control in `fields`. A list's items share one path, without their numbers, e.g. `items.price`.",
  unstable:
    "the schema's field types, and what each is stored as, may still change as it's used for content collections.",
} satisfies Doc;
