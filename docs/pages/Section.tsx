import type { Doc } from "../client/docs";

export default {
  group: "Navigation",
  imports: 'import { Section, seenSection } from "@dragonwocky/float";',
  description:
    "A part of a page, with its title, at least as tall as the Page, with arrows to the sections before and after it.",
  summary:
    "Use it to split a long page into parts to step through, e.g. a report's chapters, each at least as tall as the Page, with arrows to the next; set `natural` for parts that keep their own height, as these docs do. `seenSection()` is the `id` of the one in view, so a Sidebar link to it can show as current.",
  props: [
    { name: "title", type: "string", description: "Its heading, an `<h2>`, in sentence case." },
    { name: "children", type: "JSX.Element", description: "What's in it." },
    {
      name: "id",
      type: "string",
      description: "To link to it with a `#hash`, from this page or another.",
    },
    {
      name: "natural",
      type: "boolean",
      default: "false",
      description:
        "As tall as what's in it, rather than at least as tall as the Page, and scrolled past freely, rather than snapped to, e.g. for sections of any length one after another, as on this site.",
    },
    { name: "class", type: "Class", description: "For position." },
  ],
} satisfies Doc;
