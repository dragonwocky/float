import type { Doc } from "../src/docs";

export default {
  group: "Shell",
  description: "The app's frame, around the Sidebar and the Page, in the page's colours.",
  enforces: [
    "The Sidebar sits beside the Page, or above it as a bar on narrow windows.",
    "It applies the colour scheme chosen, or follows the device's, and ⇧⌘L toggles it.",
    "It fills its parent, so give the root element the window's height.",
    "A bar runs across the top of the window each time the page changes.",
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
  accessibility: [
    "It's a `<div>`: the Sidebar's `<nav>` and the Page's `<main>` are its landmarks.",
    "The bar across the top is decorative and hidden from screen readers: the new page's title, and its loading states, say what's happening. It's quicker, without easing out, when reduced motion is preferred.",
  ],
  dos: ["Render it once, at the root of the app."],
} satisfies Doc;
