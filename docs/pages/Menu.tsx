import type { Doc } from "../client/docs";

export default {
  group: "Actions",
  description: "A list of commands and links, opened by a Button.",
  summary:
    "Use it for actions that would crowd a view if each had a button, e.g. a row's less common actions. Its items are commands, or links for destinations. Arrow keys move through them, and typing an item's first letters jumps to it.",
  imports: 'import { Menu, MenuGroup, Separator } from "@dragonwocky/float";',
  props: [
    {
      name: "trigger",
      type: "JSX.Element",
      description: "A Button, which opens it, styled and labelled as any other.",
    },
    {
      name: "children",
      type: "JSX.Element",
      description:
        "Its items: Buttons, drawn as items, each closing it once clicked, a link with an `href`, and red with `variant=\"danger\"`; a Separator between groups; and a MenuGroup, with a `label`, for a named group, as a Palette's. A Button's `shortcut` shows at its end, rather than in a tooltip; handle pressing it yourself, e.g. with `isShortcut`. A Button with `pressed` is ticked or not, a disabled one is skipped, and a Menu among them is a submenu, opened at their side, and with the right arrow key.",
    },
  ],
} satisfies Doc;
