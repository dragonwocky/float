import type { Doc } from "../client/docs";

export default {
  group: "Views",
  description: "A tab of a Frame or an Editor, with anything in it.",
  summary:
    "Use it as their child for what isn't a file's text, e.g. a Markdown of a post beside its source, a Table of a CSV file, or an image. A Code needs none, as it's a tab by itself. Fields in it, e.g. a TableEditor's, only stop their form while its tab is shown.",
  props: [
    {
      name: "name",
      type: "string",
      description:
        "Above it, inside the border, e.g. `compose.yaml`; with others beside it, on its tab, so each needs one.",
    },
    {
      name: "icon",
      type: "JSX.Element",
      description: "Before its name on its tab, e.g. its tool's logo.",
    },
    {
      name: "children",
      type: "JSX.Element",
      description:
        "What's shown, drawn when its tab is. A Code, Table, List, TableEditor or ListEditor in it is drawn without a frame of its own.",
    },
  ],
} satisfies Doc;
