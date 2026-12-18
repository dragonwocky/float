import type { Doc } from "../client/docs";

export default {
  group: "Shell",
  description:
    "A link or button in the Sidebar, whose label moves to a tooltip when it's collapsed.",
  summary:
    "Use one for each of the app's pages, with an icon, in the Sidebar or a SidebarGroup. An `href` to a Section, e.g. `/#billing`, is current while that Section is the one in view.",
} satisfies Doc;
