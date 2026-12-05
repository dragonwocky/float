import type { Doc } from "../src/docs";

export default {
  group: "Layout",
  description: "The page's main content, beside the Sidebar, which scrolls on its own.",
  enforces: ["Its content is padded, more on wider windows, unless it's `fill`."],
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
  accessibility: ["It's the page's `<main>` landmark, so render one, in the app's shell."],
} satisfies Doc;
