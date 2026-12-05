import type { Doc } from "../src/docs";

export default {
  group: "Typography",
  description: "A key to press, one per key of a shortcut.",
  enforces: ["⌘, ⇧, ⌥ and ⌃ are drawn as icons, at the same size as letters."],
  props: [
    { name: "children", type: "string", description: 'The key, e.g. "K" or "⌘".' },
    { name: "class", type: "Class", description: "For position." },
  ],
  accessibility: [
    'It\'s a `<kbd>`. Symbol keys are read by name, e.g. "Command".',
    "Put the shortcut on the control it presses, with `aria-keyshortcuts`, too.",
  ],
  dos: ["Use `platformModifier()` from psyche for ⌘ or Ctrl, so each platform sees its own key."],
} satisfies Doc;
