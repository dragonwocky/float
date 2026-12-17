import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "A tab of an Editor that's only looked at.",
  summary:
    "Use it as an Editor's child, beside what's edited, e.g. a Comark of a post, or a Code of what a config becomes. Each is drawn without a frame of its own, as it's in the Editor's.",
  props: [
    {
      name: "name",
      type: "string",
      description:
        "Above it, inside the border, e.g. `compose.yaml`; with others in its Editor, on its tab, so each needs one.",
    },
    {
      name: "icon",
      type: "JSX.Element",
      description: "Before its name on its tab, e.g. its tool's logo.",
    },
    {
      name: "children",
      type: "JSX.Element",
      description: "What's shown, drawn when its tab is.",
    },
  ],
} satisfies Doc;
