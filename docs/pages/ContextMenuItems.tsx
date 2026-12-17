import type { Doc } from "../client/docs";

export default {
  group: "Actions",
  description: "What a ContextMenu opens: its items, as a Menu's.",
  summary:
    "Use it after a ContextMenu's ContextMenuTrigger. There's no button's text to name it, so give it a `label`.",
  props: [
    { name: "label", type: "string", description: 'Names it, for screen readers, e.g. "File".' },
    {
      name: "children",
      type: "JSX.Element",
      description: "Its items, as a MenuItems': Buttons, Separators, MenuGroups and submenus.",
    },
  ],
} satisfies Doc;
