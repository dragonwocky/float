import type { Doc } from "../src/docs";

export default {
  group: "Navigation",
  description: "The app's links down the left, which collapses to icons and can be resized.",
  imports: 'import Sidebar, { SidebarLink, collapsed, toggleSidebar } from "sparks/Sidebar";',
  enforces: [
    "Collapsing keeps each link's size and place; labels move into tooltips.",
    "On narrow windows it opens over the page, with a ring and a shadow, and closes when a link is followed.",
    "It includes the theme and collapse toggles, with their shortcuts.",
  ],
  props: [
    {
      name: "children",
      type: "JSX.Element",
      description: "`SidebarLink`s: `label`, an icon, and an `href` or `onClick`.",
    },
    {
      name: "label",
      type: "string",
      default: '"Main"',
      description: "Names its links' navigation landmark.",
    },
    { name: "footer", type: "JSX.Element", description: "Below the toggles, e.g. a Profile." },
  ],
  accessibility: [
    'Its links are in a `<nav>`; the current page\'s link is `aria-current="page"`.',
    "Opened over the page, it's a modal dialog: the page is inert, and Escape closes it.",
    "Its edge is a separator that resizes with Arrow left and right, Home and End, and collapses with Enter.",
    "⇧⌘L toggles the theme, and ⌃[ the sidebar.",
  ],
  dos: ["Keep links to the app's top-level sections, five to eight of them."],
} satisfies Doc;
