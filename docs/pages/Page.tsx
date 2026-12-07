import type { Doc } from "../client/docs";

export default {
  group: "Shell",
  description: "The page's main content, beside the Sidebar, which scrolls on its own.",
  design: ["Its content is padded, more on wider windows, unless it's `fill`."],
  props: [
    {
      name: "restore",
      type: "boolean",
      description: "Scrolls back to where it was when going back and forward.",
    },
    {
      name: "fill",
      type: "boolean",
      description:
        'Unpadded, so what\'s in it fills it to its edges, e.g. a map. Reactive, so one route can set it: `fill={route().pathname === "/map"}`.',
    },
    { name: "children", type: "JSX.Element", description: "Routes, each starting with a Title." },
    { name: "class", type: "Class", description: "For position only." },
  ],
  semantics: ["The page's `<main>` landmark."],
} satisfies Doc;
