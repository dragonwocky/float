import type { Doc } from "../client/docs";

export default {
  group: "Navigation",
  description: "Views of one thing, one at a time, without leaving the page.",
  summary:
    "Use it for views of one thing, one at a time, e.g. a project's overview and settings; use Segmented for a choice that changes one view. Give each tab an id that's unique on its page, as it's its button's: a link's #id opens and scrolls to that tab, and choosing one puts it in the address. Only the chosen tab is a stop for Tab; arrow keys move between them.",
  props: [
    { name: "label", type: "string", description: "What the tabs are views of." },
    {
      name: "tabs",
      type: "{ id, label, icon?, disabled?, content, skeleton? }[]",
      description:
        "Each tab, which a link opens with its #id, an icon before its label, whether it can't be chosen, its panel's content, and what shows while that loads.",
    },
    {
      name: "orientation",
      type: '"horizontal" | "vertical"',
      default: '"horizontal"',
      description:
        "A row above the panel, or a column beside it, e.g. for a settings page's many tabs, moved through with the up and down arrow keys.",
    },
    { name: "class", type: "Class", description: "For size and position." },
  ],
} satisfies Doc;
