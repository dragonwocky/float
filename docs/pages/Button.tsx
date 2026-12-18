import type { Doc } from "../client/docs";

export default {
  group: "Actions",
  description:
    "Does something, or goes somewhere when given an `href`; with a `label`, it's only an icon.",
  summary:
    "Use one `accent` button per view, for what people most often do there; `secondary` and `ghost` for the rest; and `danger` for what can't be undone. Label it with what happens, e.g. \"Save changes\" rather than \"OK\". Give it only an icon, with a `label`, where space is short and the icon is well known, but never for a view's main action. Use `size=\"small\"` in tight spots, e.g. in a field or a table's row. Don't disable a submit button to show a form isn't valid: let it be pressed, and show what's wrong.",
} satisfies Doc;
