import type { Doc } from "../client/docs";

export default {
  group: "Views",
  description: "Files to read in one frame, on a tab each.",
  summary:
    "Use it to show files that go together, e.g. a compose file and its Caddyfile. Its children are Codes, and Views of anything else, e.g. a Markdown of one. Use an Editor, which takes the same children, for any that are edited, Tabs for parts of a page, and a Surface with a `title` for a card with a description.",
  props: [
    {
      name: "children",
      type: "JSX.Element",
      description: "Codes and Views. With more than one, each has a tab, in their order.",
    },
    {
      name: "tab",
      type: "string",
      description: "The `name` of the one shown; unset, it keeps that itself, from the first.",
    },
    {
      name: "setTab",
      type: "(name: string) => void",
      description: "Called with the one whose tab is pressed.",
    },
    {
      name: "actions",
      type: "JSX.Element",
      description:
        "Small Buttons at the end of its header, beside the copy button, as on a titled Surface.",
    },
    { name: "class", type: "Class", description: "For size and position." },
  ],
} satisfies Doc;
