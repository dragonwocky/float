import type { Doc } from "../client/docs";

export default {
  group: "Overlays",
  description:
    "Anything, opened beside a Button: below it, or above or to the side where there's no room.",
  summary:
    "Use it for something small that's only needed now and then, e.g. a few filters or a short form, opened from its `trigger`, a Button, and closed by a click outside or Escape. Use a Menu for a list of commands, a Dialog for a form that needs all of someone's attention, and a Tooltip for a label. Menu, Select, Combobox and the date fields open in one too, so they all look and move alike.",
  props: [
    { name: "label", type: "string", description: "Names it, for screen readers." },
    { name: "trigger", type: "JSX.Element", description: "The Button that opens it." },
    { name: "children", type: "JSX.Element", description: "What it opens, padded 16px." },
    { name: "class", type: "Class", description: "Its size, e.g. `w-72`." },
  ],
} satisfies Doc;
