import type { Doc } from "../client/docs";

export default {
  group: "Overlays",
  description:
    "A short label for a button or link, shown on hover, focus or long-press. Action shows its label in one, and Button its `shortcut`.",
  design: [
    "Waits a moment before opening, then opens at once for the next trigger.",
    "Sits beside its trigger, flipping to stay on screen, and never wraps.",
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
  semantics: [
    'A `popover="hint"` opened by `interestfor` on a `<button>` or `<a>`, polyfilled where it\'s missing.',
    "It can be hovered without closing, and Escape closes it.",
  ],
  dos: ["Match its text to the trigger's name; put anything more in the page."],
  donts: [
    "Don't put anything someone needs in a tooltip: touch and screen reader users may never see it.",
  ],
} satisfies Doc;
