import type { Doc } from "../client/docs";

export default {
  group: "Status",
  description: "What's shown where there's nothing yet: what's missing, why, and what to do.",
  summary:
    "Use it for a page or panel with nothing in it yet, e.g. no projects, with an action that makes the first. Say what's missing in its `title`, and why, or what it's for, in a sentence under it. For a List or Table with no rows, use theirs: a List's `Empty` row, or a Table's `empty`.",
  props: [
    { name: "title", type: "string", description: 'What\'s missing, e.g. "No projects yet".' },
    { name: "icon", type: "JSX.Element", description: "A lucide icon, in a tile above it." },
    { name: "children", type: "JSX.Element", description: "Why, or what it's for, in a sentence." },
    {
      name: "actions",
      type: "JSX.Element",
      description: "What to do about it, e.g. a Button that creates the first.",
    },
    { name: "class", type: "Class", description: "For size and position." },
  ],
} satisfies Doc;
