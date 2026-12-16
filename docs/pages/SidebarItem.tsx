import type { Doc } from "../client/docs";

export default {
  group: "Shell",
  description:
    "A link or button in the Sidebar, whose label moves to a tooltip when it's collapsed.",
  summary:
    "Use one for each of the app's pages, with an icon, in the Sidebar or a SidebarGroup. An `href` to a Section, e.g. `/#billing`, is current while that Section is the one in view, as this site's are.",
  props: [
    { name: "label", type: "string", description: "Its text, or its tooltip when collapsed." },
    { name: "children", type: "JSX.Element", description: "Its icon, e.g. a lucide icon." },
    { name: "href", type: "string", description: "Makes it a link, current while it's open." },
    { name: "onClick", type: "(event) => void", description: "Makes it a button." },
    { name: "shortcut", type: "string[]", description: "Its keys, as on a Button." },
    {
      name: "current",
      type: "boolean",
      description: "Shown as current, e.g. for a page that isn't its `href`.",
    },
    {
      name: "bar",
      type: "boolean",
      description: "Kept on the bar above the page on narrow windows, e.g. search.",
    },
    { name: "class", type: "Class", description: "For position." },
  ],
} satisfies Doc;
