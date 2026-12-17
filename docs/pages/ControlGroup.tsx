import type { Doc } from "../client/docs";

export default {
  group: "Actions",
  description: "Buttons and fields joined into one, for controls that belong together.",
  summary:
    "Use it to join controls that belong together, e.g. export formats, text alignment, or a search with its scope. Give its buttons one variant, so they read as one control.",
  imports: 'import { ControlGroup } from "@dragonwocky/float";',
  props: [
    {
      name: "label",
      type: "string",
      description: 'What its controls are for, e.g. "Alignment", read out as the group\'s name.',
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
