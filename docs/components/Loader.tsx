import type { Doc } from "../src/docs";

export default {
  group: "Status",
  description: "A bar across the top of the window, run each time the page changes.",
  props: [],
  accessibility: [
    "It's decorative and hidden from screen readers: the new page's title, and its loading states, say what's happening.",
    "It runs faster, without easing out, when reduced motion is preferred.",
  ],
  dos: ["Render it once, in the app's shell."],
} satisfies Doc;
