import type { Doc } from "../client/docs";

export default {
  group: "Views",
  description: "A tab of a Frame or an Editor, with anything in it.",
  summary:
    "Use it as their child for what isn't a file's text, e.g. a Markdown of a post beside its source, a Table of a CSV file, or an image. A Code needs none, as it's a tab by itself. Fields in it, e.g. a TableEditor's, only stop their form while its tab is shown.",
} satisfies Doc;
