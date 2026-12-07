import type { Doc } from "../client/docs";

export default {
  group: "Overlays",
  description: "A dialog over the page, which blocks it until it's closed.",
  design: [
    "Opened by its `open` prop, so it animates out.",
    "Its panel scrolls on its own; the page behind doesn't.",
  ],
  props: [
    { name: "open", type: "boolean", description: "Whether it's shown." },
    {
      name: "label",
      type: "string",
      description: 'What it\'s announced as, e.g. "Rename project".',
    },
    {
      name: "onClose",
      type: "(event) => void",
      description:
        "Called on Escape, a click outside, or a form in it closing it. Set `open` to false here.",
    },
    { name: "palette", type: "boolean", description: "Wide and near the top, for a command menu." },
    { name: "children", type: "JSX.Element", description: "Usually a Form." },
    { name: "class", type: "Class", description: "On its panel, e.g. a wider max width." },
  ],
  semantics: [
    "A native `<dialog>` opened with `showModal()`: the page is inert, focus stays inside and returns to what opened it, and Escape closes it.",
    "A click outside closes it, but not a press inside released outside, e.g. selecting text.",
  ],
  dos: ["Put `autofocus` on the first field, or on Cancel when it confirms something destructive."],
  donts: ["Don't open a Modal from a Modal."],
} satisfies Doc;
