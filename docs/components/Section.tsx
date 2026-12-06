import type { Doc } from "../src/docs";

export default {
  group: "Navigation",
  description:
    "A part of a page, with its title, at least as tall as the Page, with arrows to the sections before and after it.",
  enforces: [
    "It's at least as tall as the Page, inside its padding, so one section fills the view.",
    "The Page snaps to a section scrolled near its top, where the first one sits.",
    "Its arrows scroll to the section before and after it in the same Page, and are disabled at either end.",
    "After an arrow is pressed, focus moves to the same arrow in the section scrolled to, so pressing again keeps going.",
  ],
  props: [
    { name: "title", type: "string", description: "Its heading, an `<h2>`, in sentence case." },
    { name: "children", type: "JSX.Element", description: "What's in it." },
    {
      name: "id",
      type: "string",
      description: "To link to it with a `#hash`, from this page or another.",
    },
    { name: "class", type: "Class", description: "For position." },
  ],
  accessibility: [
    "It's a `<section>` named by its heading, so it's a region screen readers can move between.",
    "Its arrows are buttons named Previous section and Next section, each with a tooltip.",
    "Scrolling to a section is instant when reduced motion is preferred.",
  ],
  dos: ["Use it for a page read in parts, one after another, e.g. a report's chapters."],
  donts: ["Don't use it for views of one thing; that's Tabs, which shows one at a time."],
} satisfies Doc;
