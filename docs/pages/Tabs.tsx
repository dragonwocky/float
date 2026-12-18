import type { Doc } from "../client/docs";

export default {
  group: "Navigation",
  description: "Views of one thing, one at a time, without leaving the page.",
  summary:
    "Use it for views of one thing, one at a time, e.g. a project's overview and settings; use Segmented for a choice that changes one view. It keeps the tab chosen itself; give it `tab` and `setTab` to keep it yourself, e.g. in the address with `param` and `setParam`, so a link or a reload opens it, beside any other Tabs' and a Section's #hash. Only the chosen tab is a stop for Tab; arrow keys move between them.",
} satisfies Doc;
