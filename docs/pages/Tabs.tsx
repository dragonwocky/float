import type { Doc } from "../client/docs";

export default {
  group: "Navigation",
  description: "Views of one thing, one at a time, without leaving the page.",
  summary:
    "Use it for views of one thing, one at a time, e.g. a project's overview and settings. For a choice that changes one view, use Segmented.\n\nIt keeps the chosen tab itself. To keep it yourself, give it `tab` and `setTab`, e.g. from `param` and `setParam`, so a link or a reload opens it. Only the chosen tab is a Tab stop; arrow keys move between them.",
} satisfies Doc;
