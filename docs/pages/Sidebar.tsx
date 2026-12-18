import type { Doc } from "../client/docs";

export default {
  group: "Shell",
  description: "The app's links down the left, which collapses to icons and can be resized.",
  summary:
    "Use it once, in the Shell, for the app's links: its top-level sections first, with icons, then the rest grouped under labels. Give each group an icon and an overview page, so it can be reached while the sidebar's collapsed. Show what's beside the brand, e.g. a version, only when not `railed()`: the rail has room for an icon, and the bar above the page for more.",
  imports: 'import { collapsed, railed, Sidebar, toggleSidebar } from "@dragonwocky/float";',
} satisfies Doc;
