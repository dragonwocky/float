import type { Doc } from "../client/docs";

export default {
  group: "Shell",
  description: "The app's frame, around the Sidebar and the Page, in the page's colours.",
  design: [
    "The Sidebar sits beside the Page, or above it on narrow windows.",
    "It applies the colour scheme chosen, or the device's; ⇧⌘L toggles it.",
    "A bar runs across the top each time the page changes, hidden from screen readers.",
    "It fills its parent, so give the root element the window's height.",
  ],
  props: [
    {
      name: "children",
      type: "JSX.Element",
      description:
        "The Sidebar, then the Page, with anything rendered once, e.g. Toasts and a Commands.",
    },
    { name: "class", type: "Class", description: "For size and position." },
  ],
  semantics: ["A `<div>`: the Sidebar's `<nav>` and the Page's `<main>` are the landmarks."],
  dos: ["Render it once, at the root of the app."],
} satisfies Doc;
