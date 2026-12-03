import type { Doc } from "../src/docs";

export default {
  group: "Actions",
  description: "A button that opens a list of commands and links.",
  imports: 'import Menu, { type Item } from "sparks/Menu";',
  enforces: [
    "It opens as an overlay beside its button, flipping to stay on screen.",
    "Its items' corners are concentric with it.",
    "It fades in quickly, and without motion when reduced motion is preferred.",
  ],
  props: [
    {
      name: "items",
      type: "Item[]",
      description:
        '`{ label, icon?, danger?, href }` for a link, `{ label, icon?, danger?, onSelect }` for a command, or `"separator"` between groups.',
    },
    { name: "children", type: "JSX.Element", description: "The button's content." },
    { name: "label", type: "string", description: "Names a button that's only an icon." },
    { name: "accent", type: "boolean", description: "Styles the button as an accent Button." },
    { name: "class", type: "Class", description: "On its button." },
  ],
  accessibility: [
    "The button says it opens a menu, and whether it's open. It opens on click, Enter, Space and Arrow down.",
    "Opened from the keyboard, focus moves to the first item; Arrow up and down, Home and End move between items, and Tab leaves.",
    "Escape or a click outside closes it, and focus goes back to its button.",
    "Where the browser has `focusgroup`, it gives the menu and items their roles and arrow keys; elsewhere sparks does.",
    "Items are buttons, or links for destinations, so they keep a link's behaviours.",
  ],
  dos: [
    "Use it for actions that would crowd a view if each had a button, e.g. a row's less common actions.",
  ],
  donts: ["Don't use it to choose a value: that's a Select or RadioGroup."],
} satisfies Doc;
