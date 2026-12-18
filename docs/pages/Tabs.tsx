import type { Doc } from "../client/docs";

export default {
  group: "Navigation",
  description: "Views of one thing, one at a time, without leaving the page.",
  summary:
    "Use it for views of one thing, one at a time, e.g. a project's overview and settings; use Segmented for a choice that changes one view. It keeps the tab chosen itself; give it `tab` and `setTab` to keep it yourself, e.g. in the address with `param` and `setParam`, so a link or a reload opens it, beside any other Tabs' and a Section's #hash. Only the chosen tab is a stop for Tab; arrow keys move between them.",
  props: [
    { name: "label", type: "string", description: "What the tabs are views of." },
    {
      name: "tabs",
      type: "{ id, label, icon?, disabled?, content, skeleton? }[]",
      description:
        "Each tab: an id unique among them, its label, an icon before it, whether it can't be chosen, its panel's content, and what shows while that loads.",
    },
    {
      name: "tab",
      type: "string",
      description:
        "The chosen tab's id; the app's, given this or `setTab`. Unset, or one that can't be chosen, opens the first that can.",
    },
    {
      name: "setTab",
      type: "(id: string) => void",
      description:
        "Called with a tab's id as it's chosen, e.g. `(id) => setParam(\"tab\", id)` to keep it in the address.",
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
