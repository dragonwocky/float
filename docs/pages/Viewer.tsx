import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description: "Files to read in one frame, on a tab each.",
  summary:
    "Use it to show files that go together, e.g. a compose file and its Caddyfile. Its children are Codes, and ViewerTabs of anything else, e.g. a Comark of one. Use an Editor, which takes the same children, for any that are edited, and Tabs for parts of a page.",
  props: [
    {
      name: "children",
      type: "JSX.Element",
      description: "Codes and ViewerTabs. With more than one, each has a tab, in their order.",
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
      name: "toolbar",
      type: "JSX.Element",
      description: "Controls beside the copy button, above what's shown.",
    },
    {
      name: "actions",
      type: "JSX.Element",
      description: "Buttons in a bar under what's shown.",
    },
    { name: "class", type: "Class", description: "For size and position." },
  ],
} satisfies Doc;
