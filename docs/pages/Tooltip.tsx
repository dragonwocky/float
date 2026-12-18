import type { Doc } from "../client/docs";

export default {
  group: "Overlays",
  description:
    "A short label for a button or link, shown on hover, focus or long-press. A Button shows its `label` in one, and its `shortcut`.",
  summary:
    "Use it for a short label on a button or link, matching the trigger's name; a Button with a `label` or `shortcut` shows one itself. Don't put anything someone needs in one: touch and screen reader users may never see it.",
} satisfies Doc;
