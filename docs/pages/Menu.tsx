import type { Doc } from "../client/docs";

export default {
  group: "Actions",
  description: "A button that opens a list of commands and links.",
  imports: 'import { Menu, type MenuItem } from "@dragonwocky/sparks";',
  design: [
    "Opens beside its button, flipping to stay on screen.",
    "Fades in quickly, without motion when reduced motion is preferred.",
  ],
  props: [
    {
      name: "items",
      type: "MenuItem[]",
      description:
        '`{ label, icon?, danger?, href, target? }` for a link, opened in a new tab with `target: "_blank"`, `{ label, icon?, danger?, onSelect }` for a command, or `"separator"` between groups.',
    },
    { name: "children", type: "JSX.Element", description: "The button's content." },
    { name: "label", type: "string", description: "Names a button that's only an icon." },
    { name: "accent", type: "boolean", description: "Styles the button as an accent Button." },
    { name: "class", type: "Class", description: "On its button." },
  ],
  semantics: [
    "Its button says it opens a menu, and whether it's open; it opens on click, Enter, Space and Arrow down.",
    "Opened from the keyboard, focus moves to the first item; arrow keys, Home and End move between items, and Escape closes it, back to its button.",
    "Items are buttons, or links for destinations.",
  ],
  dos: [
    "Use it for actions that would crowd a view if each had a button, e.g. a row's less common actions.",
  ],
  donts: ["Don't use it to choose a value: that's a Select or Radios."],
} satisfies Doc;
