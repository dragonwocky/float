import type { Doc } from "../client/docs";

export default {
  group: "Overlays",
  description:
    "A short label for a button or link, shown on hover, focus or long-press. A Button shows its `label` in one, and its `shortcut`.",
  summary:
    "Use it for a short label on a button or link, matching the trigger's name; a Button with a `label` or `shortcut` shows one itself. Don't put anything someone needs in one: touch and screen reader users may never see it.",
  props: [
    {
      name: "id",
      type: "string",
      description: "Matches its trigger's `interestfor`. Use `createUniqueId()`.",
    },
    {
      name: "side",
      type: '"top" | "bottom" | "left" | "right" | "none"',
      default: '"bottom"',
      description:
        "Which side of its trigger it opens on, flipping to the other where there's no room; `none` to place it with `class`.",
    },
    { name: "shortcut", type: "string[]", description: "Keys shown after its text." },
    { name: "children", type: "JSX.Element", description: "A few words." },
    { name: "class", type: "Class", description: 'For position, with `side="none"`.' },
  ],
} satisfies Doc;
