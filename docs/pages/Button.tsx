import type { Doc } from "../client/docs";

export default {
  group: "Actions",
  description:
    "Does something, or goes somewhere when given an `href`; with a `label`, it's only an icon.",
  summary:
    'Use one `accent` button per view, for its most common action; `secondary` or `ghost` for the rest; and `danger` for what can\'t be undone. Label it with what happens, e.g. "Save changes", not "OK".\n\nGive it only an icon, with a `label`, where space is short and the icon is well known, but never for a view\'s main action. Use `size="small"` in tight spots, e.g. in a field or a table row.\n\nDon\'t disable a submit button because a form isn\'t valid: let it be pressed, and show what\'s wrong.',
} satisfies Doc;
