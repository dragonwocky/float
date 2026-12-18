import type { Doc } from "../client/docs";

export default {
  group: "Actions",
  description: "What a Menu opens: its items.",
  summary:
    "Use it after a Menu's MenuTrigger, so its items are read next. It's named as its trigger is, or by its `label`.",
  props: [
    {
      name: "children",
      type: "JSX.Element",
      description:
        'Buttons, drawn as items, each closing it once clicked, a link with an `href`, and red with `variant="danger"`; a Separator between groups; and a MenuGroup for a named group. A Button\'s `shortcut` shows at its end, rather than in a tooltip; handle pressing it yourself, e.g. with `isShortcut`. A Button with `pressed` is ticked or not, a disabled one is skipped, and a Menu among them is a submenu, opened at their side, and with the right arrow key.',
    },
    {
      name: "label",
      type: "string",
      description: "Names it, for screen readers, in place of its trigger's name.",
    },
    {
      name: "orientation",
      type: '"vertical" | "horizontal"',
      default: '"vertical"',
      description:
        "A column, or a row, e.g. a toolbar's toggles, moved through with the left and right arrow keys. In a row, an icon's item is square, a ticked one is filled rather than ticked, its shortcut is in its tooltip, a Separator runs up and down, and a submenu opens below its item.",
    },
    {
      name: "class",
      type: "Class",
      description:
        "Its width, in place of a column's 12rem at least, e.g. `min-w-0` for short items, such as times.",
    },
  ],
} satisfies Doc;
