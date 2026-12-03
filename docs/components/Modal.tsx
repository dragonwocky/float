import type { Doc } from "../src/docs";

export default {
  group: "Overlays",
  description: "A dialog over the page, which blocks it until it's closed.",
  enforces: [
    "It's opened by its `open` prop rather than by rendering it, so it animates out and keeps its place.",
    "Its panel is an overlay, with a ring and a shadow, and scrolls on its own.",
    "The page behind it doesn't scroll.",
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
  accessibility: [
    "It's a native `<dialog>` opened with `showModal()`, so the page is inert, focus stays inside, and Escape closes it.",
    "Focus goes back to what opened it when it closes.",
    "A click outside closes it, but not a press inside, such as selecting text, released outside.",
  ],
  dos: ["Put `autofocus` on the first field, or on Cancel when it confirms something destructive."],
  donts: ["Don't open a Modal from a Modal."],
} satisfies Doc;
