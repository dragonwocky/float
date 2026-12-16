import type { Doc } from "../client/docs";

export default {
  group: "Actions",
  description: "Buttons joined into one, for actions that belong together.",
  summary:
    "Use it to join buttons for actions that belong together, e.g. export formats or text alignment. Give its buttons one variant, so they read as one control.",
  imports: 'import { ButtonGroup } from "@dragonwocky/float";',
  props: [
    {
      name: "label",
      type: "string",
      description: 'What its buttons are for, e.g. "Alignment", read out as the group\'s name.',
    },
    {
      name: "children",
      type: "JSX.Element",
      description: "Its Buttons, Menus, Inputs or Selects; give a field `hideLabel`.",
    },
    {
      name: "orientation",
      type: '"horizontal" | "vertical"',
      default: '"horizontal"',
      description: "A row, or a column, e.g. a toolbar down a canvas's side.",
    },
    { name: "class", type: "Class", description: "For position." },
  ],
} satisfies Doc;
