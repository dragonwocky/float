import type { Doc } from "../src/docs";

export default {
  group: "Layout",
  description: "The app's frame, around the Sidebar and the Page, in the page's colours.",
  enforces: [
    "The Sidebar sits beside the Page, or above it as a bar on narrow windows.",
    "It applies the colour scheme chosen, or follows the device's, and ⇧⌘L toggles it.",
    "It fills its parent, so give the root element the window's height.",
  ],
  props: [
    {
      name: "children",
      type: "JSX.Element",
      description:
        "The Sidebar, then the Page, with anything rendered once, e.g. a Loader, Toasts and a Commands.",
    },
    { name: "class", type: "Class", description: "For size and position." },
  ],
  accessibility: [
    "It's a `<div>`: the Sidebar's `<nav>` and the Page's `<main>` are its landmarks.",
  ],
  dos: ["Render it once, at the root of the app."],
} satisfies Doc;
