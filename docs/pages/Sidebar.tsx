import type { Doc } from "../client/docs";

export default {
  group: "Shell",
  description: "The app's links down the left, which collapses to icons and can be resized.",
  summary:
    "Use it once, in the Shell, for the app's links: its top-level sections first, with icons, then the rest grouped under labels. Give each group an icon and an overview page, so it can be reached while the sidebar's collapsed. Show what's beside the brand, e.g. a version, only when not `railed()`: the rail has room for an icon, and the bar above the page for more.",
  imports:
    'import { Sidebar, Group, Item, collapsed, railed, toggleSidebar } from "@dragonwocky/float";',
  props: [
    {
      name: "children",
      type: "JSX.Element",
      description:
        "`Item`s: `label`, an optional icon, an `href` or `onClick`, `shortcut` keys as on Button, and `bar` to keep it on the bar on narrow windows; and `Group`s of them. An `href` to a Section, e.g. `/#billing`, is current while that Section is the one in view, as this site's are.",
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
} satisfies Doc;
