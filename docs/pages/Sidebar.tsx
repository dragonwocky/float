import type { Doc } from "../client/docs";

export default {
  group: "Shell",
  description: "The app's links down the left, which collapses to icons and can be resized.",
  summary:
    "Use it once, in the Shell, for the app's links: its top-level sections first, with icons, then the rest grouped under labels. Give each group an icon and an overview page, so it can be reached while the sidebar's collapsed. Show what's beside the brand, e.g. a version, only when not `railed()`: the rail has room for an icon, and the bar above the page for more.",
  imports: 'import { collapsed, railed, Sidebar, toggleSidebar } from "@dragonwocky/float";',
  props: [
    {
      name: "children",
      type: "JSX.Element",
      description: "SidebarItems, and SidebarGroups of them.",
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
    {
      name: "collapsed",
      type: "boolean",
      description:
        "On a wide window, whether it's collapsed to a rail; the app's, given this or `setCollapsed`, in place of local storage's `fl-sidebar-collapsed`. On a narrow one, it's a bar above the page, opened over it, whatever this is.",
    },
    {
      name: "setCollapsed",
      type: "(collapsed: boolean) => void",
      description:
        "Called as it's collapsed or expanded on a wide window, by its button, its shortcut or dragging its edge.",
    },
    {
      name: "width",
      type: "number",
      default: "224",
      description:
        "Its width in px, on a wide window, expanded; the app's, given this or `setWidth`, in place of local storage's `fl-sidebar-width`.",
    },
    {
      name: "setWidth",
      type: "(width: number) => void",
      description: "Called with its width once its edge is dragged or moved with the arrow keys.",
    },
    { name: "class", type: "Class", description: "For position." },
  ],
} satisfies Doc;
