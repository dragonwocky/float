import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description: "A key to press, one per key of a shortcut.",
  summary:
    "Use it to show a shortcut, one per key, with `mod` for ⌘ or Ctrl, so each platform sees its own; use Shortcut where it can be tried. Put the shortcut on the control it presses too, with `aria-keyshortcuts`.",
  props: [
    { name: "children", type: "string", description: 'The key, e.g. "K" or "⌘".' },
    { name: "class", type: "Class", description: "For position." },
  ],
} satisfies Doc;
