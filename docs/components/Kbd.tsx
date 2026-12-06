import type { Doc } from "../src/docs";

export default {
  group: "Typography",
  description: "A key to press, one per key of a shortcut.",
  design: ["⌘, ⇧, ⌥ and ⌃ are drawn as icons, the size of letters."],
  props: [
    { name: "children", type: "string", description: 'The key, e.g. "K" or "⌘".' },
    { name: "class", type: "Class", description: "For position." },
  ],
  semantics: ['A `<kbd>`; symbol keys are read by name, e.g. "Command".'],
  dos: [
    "Put the shortcut on the control it presses too, with `aria-keyshortcuts`.",
    "Use `platformModifier()` from psyche for ⌘ or Ctrl, so each platform sees its own key.",
  ],
} satisfies Doc;
