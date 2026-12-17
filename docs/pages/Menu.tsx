import type { Doc } from "../client/docs";

export default {
  group: "Actions",
  description: "A list of commands and links, opened by a Button.",
  summary:
    "Use it for actions that would crowd a view if each had a button, e.g. a row's less common actions. Its items are commands, or links for destinations. Arrow keys move through them, and typing an item's first letters jumps to it.",
  imports: 'import { Menu, MenuItems, MenuTrigger, Separator } from "@dragonwocky/float";',
  props: [
    {
      name: "children",
      type: "JSX.Element",
      description: "Its MenuTrigger, then its MenuItems.",
    },
  ],
} satisfies Doc;
