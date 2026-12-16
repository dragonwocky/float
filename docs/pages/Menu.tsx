import type { Doc } from "../client/docs";

export default {
  group: "Actions",
  description: "A list of commands and links, opened by a Button.",
  summary:
    "Use it for actions that would crowd a view if each had a button, e.g. a row's less common actions. Its items are commands, or links for destinations.",
  imports: 'import { Menu, type MenuItem } from "@dragonwocky/float";',
  props: [
    {
      name: "items",
      type: "MenuItem[]",
      description:
        '`{ label, icon?, group?, shortcut?, danger?, href, target? }` for a link, opened in a new tab with `target: "_blank"`, `{ label, icon?, group?, shortcut?, danger?, onSelect }` for a command, `"separator"` between groups, or a Button, drawn as an item, which closes it once clicked. As a Palette\'s, entries in a row with the same `group` go under its name, and a `shortcut`\'s keys show at an entry\'s end; handle pressing them yourself, e.g. with `isShortcut`. A Button among them shows its `shortcut` there too, rather than in a tooltip.',
    },
    {
      name: "children",
      type: "JSX.Element",
      description: "A Button, which opens it, styled and labelled as any other.",
    },
  ],
} satisfies Doc;
