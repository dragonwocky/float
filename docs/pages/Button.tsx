import type { Doc } from "../client/docs";

export default {
  group: "Actions",
  description:
    "Does something, or goes somewhere when given an `href`; with a `label`, it's only an icon.",
  summary:
    "Use one `accent` button per view, for what people most often do there; `secondary` and `ghost` for the rest; and `danger` for what can't be undone. Label it with what happens, e.g. \"Save changes\" rather than \"OK\". Give it only an icon, with a `label`, where space is short and the icon is well known, but never for a view's main action. Use `size=\"small\"` in tight spots, e.g. in a field or a table's row. Don't disable a submit button to show a form isn't valid: let it be pressed, and show what's wrong.",
  props: [
    {
      name: "variant",
      type: '"accent" | "secondary" | "ghost" | "danger"',
      default: '"ghost"',
      description:
        "`accent` for the main action of a view, `secondary` for others that stand out, `ghost` for the rest, and `danger` for one that destroys something.",
    },
    {
      name: "size",
      type: '"small"',
      description:
        "28px tall rather than 40px, over the 24px minimum target, for tight spots, e.g. in a field or a table's row.",
    },
    {
      name: "label",
      type: "string",
      description:
        'Makes it only an icon, its children, named by this, e.g. "Delete", which its tooltip shows.',
    },
    {
      name: "pressed",
      type: "boolean",
      description: "Makes it a toggle, announced as pressed or not.",
    },
    {
      name: "href",
      type: "string",
      description: "Makes it a link, to go somewhere rather than do something.",
    },
    {
      name: "target",
      type: '"_blank"',
      description: "With an `href`, opens it in a new tab, e.g. another app's page.",
    },
    {
      name: "type",
      type: '"button" | "submit" | "reset"',
      default: '"submit" in a form, or "button" with a `label`',
      description: "Its role in a form. Without an `href`.",
    },
    { name: "onClick", type: "(event) => void", description: "What it does. Without an `href`." },
    { name: "disabled", type: "boolean", description: "Can't be pressed. Without an `href`." },
    {
      name: "loading",
      type: "boolean",
      description:
        "Busy, e.g. while what it started saves: a Spinner over what's in it, which keeps its width, read out as busy, and clicks do nothing while it keeps focus.",
    },
    {
      name: "shortcut",
      type: "string[]",
      description:
        'Its keys, shown in a tooltip and set as `aria-keyshortcuts`, e.g. `[mod, "K"]`.',
    },
    { name: "class", type: "Class", description: "For size and position." },
  ],
} satisfies Doc;
