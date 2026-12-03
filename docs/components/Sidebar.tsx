import type { Doc } from "../src/docs";

export default {
  group: "Navigation",
  description: "The app's links down the left, which collapses to icons and can be resized.",
  imports:
    'import Sidebar, { SidebarGroup, SidebarLink, collapsed, toggleSidebar } from "sparks/Sidebar";',
  enforces: [
    "Collapsing keeps each link's size and place; labels move into tooltips.",
    "On narrow windows it's a bar above the page, of the links marked `bar` and the toggles; it opens over the page, with a ring, a shadow and a backdrop, and closes when a link is followed or the page is clicked.",
    "It includes the theme and collapse toggles, with their shortcuts.",
    "Its links scroll on their own, with the current page's kept in view, while the toggles stay put.",
    "Groups are as far apart as the toggles are from the links. Collapsed, a group with an icon shows as it, current when one of its pages is; a link without an icon only shows expanded.",
  ],
  props: [
    {
      name: "children",
      type: "JSX.Element",
      description:
        "`SidebarLink`s: `label`, an optional icon, an `href` or `onClick`, and `bar` to keep it on the bar on narrow windows; and `SidebarGroup`s of them.",
    },
    {
      name: "SidebarGroup",
      type: "{ label, icon?, href? }",
      description:
        "Links under a label, like this site's. Its `href` is an overview of its pages, which its label links to; with an `icon`, the two stand in for it collapsed.",
    },
    {
      name: "label",
      type: "string",
      default: '"Main"',
      description: "Names its links' navigation landmark.",
    },
    { name: "footer", type: "JSX.Element", description: "Below the toggles, e.g. a Profile." },
    { name: "class", type: "Class", description: "For position." },
  ],
  accessibility: [
    'Its links are in a `<nav>`; the current page\'s link is `aria-current="page"`.',
    "Each group is a `role=group`, named by its label, which stays for screen readers when collapsed.",
    "Opened over the page, it's a modal dialog: the page is inert, and Escape closes it.",
    "Its edge is a separator that resizes with Arrow left and right, Home and End, and collapses with Enter.",
    "⇧⌘L toggles the theme, and ⌃[ the sidebar.",
  ],
  dos: [
    "Put the app's top-level sections first, with icons; group the rest under labels.",
    "Give groups an icon and an overview page, so they can be reached collapsed.",
  ],
} satisfies Doc;
