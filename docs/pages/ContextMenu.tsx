import type { Doc } from "../client/docs";

export default {
  group: "Actions",
  description: "A Menu opened where something is right-clicked or long-pressed.",
  summary:
    "Use it for shortcuts to what can be done to something, e.g. a row or a file, that are also reachable another way, such as a Menu's Button, as nothing shows it's there. Its items are a Menu's. It opens with the context menu key or Shift+F10 too, under what's focused.",
  shortcuts: [{ keys: ["Shift", "F10"], does: "Opens it from what's focused" }],
  props: [
    {
      name: "trigger",
      type: "JSX.Element",
      description: "What's right-clicked to open it, e.g. a row.",
    },
    { name: "label", type: "string", description: 'Names it, for screen readers, e.g. "File".' },
    {
      name: "children",
      type: "JSX.Element",
      description: "Its items, as a Menu's: Buttons, Separators, MenuGroups and submenus.",
    },
    {
      name: "class",
      type: "Class",
      description: "On the trigger's wrapper, which otherwise isn't drawn.",
    },
  ],
} satisfies Doc;
