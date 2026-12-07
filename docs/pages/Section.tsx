import type { Doc } from "../client/docs";

export default {
  group: "Navigation",
  description:
    "A part of a page, with its title, at least as tall as the Page, with arrows to the sections before and after it.",
  design: [
    "At least as tall as the Page, which snaps to it.",
    "Its arrows go to the section before and after, disabled at either end, and keep focus on the same arrow, so pressing again keeps going.",
    "Scrolling is instant when reduced motion is preferred.",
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
  semantics: [
    "A `<section>` named by its heading, so it's a region.",
    "Its arrows are buttons named Previous section and Next section.",
  ],
  dos: ["Use it for a page read in parts, one after another, e.g. a report's chapters."],
  donts: ["Don't use it for views of one thing; that's Tabs, which shows one at a time."],
} satisfies Doc;
