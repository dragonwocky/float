import type { Doc } from "../client/docs";

export default {
  description: "A key to press, one per key of a shortcut.",
  summary:
    "Use it to show a shortcut, one per key, with `mod` for ⌘ or Ctrl, so each platform sees its own; use KbdGroup for a shortcut's keys, and to let it be tried. Put the shortcut on the control it presses too, with `aria-keyshortcuts`.",
} satisfies Doc;
