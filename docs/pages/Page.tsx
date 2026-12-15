import type { Doc } from "../client/docs";

export default {
  group: "Shell",
  description: "The page's main content, beside the Sidebar, which scrolls on its own.",
  summary:
    "Use it once, beside the Sidebar in the Shell, around the app's Routes. Set `fill` for content that runs to its edges, e.g. a map, and `restore` to scroll back to where it was when going back.",
  props: [
    {
      name: "restore",
      type: "boolean",
      description:
        "Scrolls back to where it was when going back and forward, or to the `#hash` it's opened at, staying there as what's above loads.",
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
} satisfies Doc;
