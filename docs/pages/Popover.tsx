import type { Doc } from "../client/docs";

export default {
  group: "Overlays",
  description:
    "Anything, opened beside a Button: below it, or above or to the side where there's no room.",
  summary:
    "Use it for something small that's only needed now and then, e.g. a few filters or a short form, opened from its PopoverTrigger, a Button, and closed by a click outside or Escape. Use a Menu for a list of commands, a Dialog for a form that needs all of someone's attention, and a Tooltip for a label. Menu, Select, Combobox and the date fields open in one too, so they all look and move alike.",
  props: [
    {
      name: "children",
      type: "JSX.Element",
      description: "Its PopoverTrigger, then its PopoverContent.",
    },
  ],
} satisfies Doc;
