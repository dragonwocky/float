import type { Doc } from "../client/docs";

export default {
  group: "Overlays",
  description:
    "Anything, opened beside a Button: below it, or above or to the side where there's no room.",
  summary:
    "Use it for something small needed now and then, e.g. a few filters or a short form. It opens from its PopoverTrigger, a Button, and closes on a click outside or Escape.\n\nFor a list of commands, use a Menu; for a form that needs full attention, a Dialog; for a label, a Tooltip. Menu, Select, TagInput and the date inputs open in one too, so they look and move alike.",
} satisfies Doc;
