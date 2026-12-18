import type { Doc } from "../client/docs";

export default {
  group: "Overlays",
  description: "A popup over the page, of any size, which blocks the page until it's closed.",
  summary:
    "Use it for what must hold attention until it's closed, e.g. a list of shortcuts or a preview; use a Dialog for a form. It's as big as what's in it, up to the window, as a column: put what may not fit in a ScrollArea, which shrinks to fit and scrolls. Pad it with `pad`, as a Surface, and give it a size with `class`. Open and close it with its `open` prop.",
  props: [
    { name: "open", type: "boolean", description: "Whether it's shown." },
    {
      name: "label",
      type: "string",
      description: 'What it\'s announced as, e.g. "Keyboard shortcuts".',
    },
    {
      name: "labelledBy, describedBy",
      type: "string",
      description:
        "The ids of what in it names and describes it, e.g. its heading, read in place of `label`.",
    },
    {
      name: "role",
      type: '"alertdialog"',
      description:
        "For one that asks for a choice before going on, e.g. a confirmation that can't be dismissed.",
    },
    {
      name: "onClose",
      type: "(event) => void",
      description:
        "Called on Escape, a click outside, or a form in it closing it. Set `open` to false here, or give `setOpen`.",
    },
    {
      name: "setOpen",
      type: "(open: boolean) => void",
      description:
        "Called with false as it's closed, in place of `onClose`, and as its `shortcut` opens or closes it.",
    },
    {
      name: "shortcut",
      type: "string[]",
      description:
        "Opens or closes it from anywhere in the app, with `setOpen`, as Kbd shows the keys, e.g. `[mod, \"K\"]` for the app's search, a Palette, which it focuses as it opens and closes once one's run. Show it on what opens it too, e.g. a Search item in the Sidebar.",
    },
    {
      name: "dismissable",
      type: "boolean",
      default: "true",
      description:
        "False, it's closed only by what's in it, e.g. a form's actions: not by a click outside, or Escape.",
    },
    { name: "children", type: "JSX.Element", description: "What it shows." },
    {
      name: "pad",
      type: '"none" | "tight" | "normal" | "loose"',
      default: '"none"',
      description: "Its panel's padding, as a Surface's; none, for what pads itself.",
    },
    {
      name: "class",
      type: "Class",
      description: "On its panel, e.g. a width.",
    },
  ],
} satisfies Doc;
