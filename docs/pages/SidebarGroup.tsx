import type { Doc } from "../client/docs";

export default {
  group: "Shell",
  description: "SidebarItems under a label, like this site's.",
  summary:
    "Use it for links that belong together. Its `href` is an overview of its pages, which its label links to; with an `icon`, the two stand in for it while the Sidebar's collapsed.",
  props: [
    { name: "label", type: "string", description: "What its links are." },
    { name: "icon", type: "JSX.Element", description: "What it shows as when collapsed." },
    { name: "href", type: "string", description: "An overview of its pages." },
    { name: "children", type: "JSX.Element", description: "SidebarItems." },
    { name: "class", type: "Class", description: "For position." },
  ],
} satisfies Doc;
