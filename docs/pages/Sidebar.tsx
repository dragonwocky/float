import type { Doc } from "../client/docs";

export default {
  group: "Shell",
  description: "The app's links down the left, which collapses to icons and can be resized.",
  imports:
    'import { Sidebar, Group, Item, collapsed, railed, toggleSidebar } from "@dragonwocky/float";',
  design: [
    "Collapsing keeps each link's size and place; labels move into tooltips.",
    "On narrow windows it's a bar above the page, of the links marked `bar` and the toggles, and opens over the page.",
    "Its links scroll, keeping the current page's in view, while the toggles stay put.",
    "The current page's link is marked with an accent bar, which slides to the next as the page changes.",
    "Collapsed, a group with an icon shows as it; a link without an icon shows only expanded.",
  ],
  props: [
    {
      name: "children",
      type: "JSX.Element",
      description:
        "`Item`s: `label`, an optional icon, an `href` or `onClick`, `shortcut` keys as on Button, and `bar` to keep it on the bar on narrow windows; and `Group`s of them.",
    },
    {
      name: "Group",
      type: "{ label, icon?, href? }",
      description:
        "Links under a label, like this site's. Its `href` is an overview of its pages, which its label links to; with an `icon`, the two stand in for it collapsed.",
    },
    {
      name: "brand",
      type: "JSX.Element",
      description:
        "The app's mark, e.g. an `<img>` 16px square with alt text: atop the sidebar, or centred on the bar on narrow windows. It links to the app's root.",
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
  semantics: [
    'Its links are in a `<nav>`; the current page\'s is `aria-current="page"`.',
    'Each group is a `role="group"` named by its label.',
    "Opened over the page, it's a modal dialog: and the page is inert.",
    "Its edge is a separator: Arrow left and right, Home and End resize it, and Enter collapses it.",
    "Its theme is a select of light, dark and system.",
  ],
  dos: [
    "Put the app's top-level sections first, with icons; group the rest under labels.",
    "Give groups an icon and an overview page, so they can be reached collapsed.",
    "Hide what's beside the brand, e.g. a version, only when `railed()`: the rail has room for an icon, the bar above the page for more.",
  ],
} satisfies Doc;
