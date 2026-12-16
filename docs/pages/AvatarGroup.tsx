import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description: "Avatars overlapping in a row, e.g. a project's members.",
  summary:
    "Use it for several people at once, e.g. who's in a project or on a call. Each Avatar is cut away where the next overlaps it, so it reads on any background; past `max`, how many more there are is shown. Its Avatars are a line tall.",
  props: [
    {
      name: "label",
      type: "string",
      description: 'Read out in place of them all, e.g. "Ada, Grace and 3 others".',
    },
    {
      name: "max",
      type: "number",
      description: "How many are shown, the rest counted after them.",
    },
    { name: "children", type: "JSX.Element", description: "Avatars." },
    { name: "class", type: "Class", description: "For position." },
  ],
} satisfies Doc;
