import type { Doc } from "../client/docs";

export default {
  group: "Navigation",
  imports: 'import { Section, seenSection } from "@dragonwocky/float";',
  description:
    "A part of a page, with its title, at least as tall as the Page, with arrows to the sections before and after it.",
  summary:
    "Use it to split a long page into parts to step through, e.g. a report's chapters, each at least as tall as the Page, with arrows to the next; set `natural` for parts that keep their own height, as these docs do. `seenSection()` is the `id` of the one in view, so a Sidebar link to it can show as current.",
} satisfies Doc;
