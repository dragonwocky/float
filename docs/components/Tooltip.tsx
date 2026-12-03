import type { Doc } from "../src/docs";

export default {
  group: "Overlays",
  description: "A short label for a button or link, shown on hover, focus or long-press.",
  imports: 'import Tooltip, { interestTrigger } from "sparks/Tooltip";',
  enforces: [
    "It waits a moment before opening, then opens at once for the next trigger, while one is open.",
    "It sits beside its trigger, flipping to stay on screen, and never wraps.",
  ],
  props: [
    {
      name: "id",
      type: "string",
      description: "Matches its trigger's `interestfor`. Use `createUniqueId()`.",
    },
    {
      name: "side",
      type: '"bottom" | "right" | "none"',
      default: '"bottom"',
      description: "Where it opens; `none` to place it with `class`.",
    },
    { name: "shortcut", type: "string[]", description: "Keys shown after its text." },
    { name: "children", type: "JSX.Element", description: "A few words." },
    { name: "class", type: "Class", description: 'For position, with `side="none"`.' },
  ],
  accessibility: [
    'It\'s a `popover="hint"` opened by `interestfor` on a `<button>` or `<a>`; give the trigger `interestTrigger` for its delays.',
    "Where the browser lacks `interestfor`, sparks loads a polyfill for it.",
    "It can be hovered without closing, and Escape closes it.",
    "Its text should match the trigger's name, which is read already; anything more belongs in the page.",
  ],
  donts: [
    "Don't put anything someone needs in a tooltip: touch and screen reader users may never see it.",
  ],
} satisfies Doc;
