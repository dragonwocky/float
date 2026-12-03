import type { Doc } from "../src/docs";

export default {
  group: "Layout and type",
  description: "The page's main content, beside the Sidebar, which scrolls on its own.",
  props: [
    {
      name: "restore",
      type: "boolean",
      description: "Scrolls back to where it was when going back and forward.",
    },
    { name: "children", type: "JSX.Element", description: "Routes, each starting with a Title." },
    { name: "class", type: "Class", description: "e.g. padding." },
  ],
  accessibility: ["It's the page's `<main>` landmark, so render one, in the app's shell."],
} satisfies Doc;
