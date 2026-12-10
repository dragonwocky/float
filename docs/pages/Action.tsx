import type { Doc } from "../client/docs";

export default {
  group: "Actions",
  description: "A button that's only an icon, with its label as a tooltip.",
  design: [
    "Its label is also its tooltip, so the two always match.",
    "It's 28px square, over the 24px minimum target.",
    "Pressed, it's filled.",
  ],
  props: [
    { name: "label", type: "string", description: 'What it does, e.g. "Delete".' },
    {
      name: "tone",
      type: '"neutral" | "info" | "success" | "warning" | "danger" | "confirm" | "discard"',
      default: '"neutral"',
      description:
        "A status tone colours it on hover, e.g. `danger` for destructive actions; `confirm` and `discard` are for a pair that saves or drops an edit in place.",
    },
    {
      name: "pressed",
      type: "boolean",
      description: "Makes it a toggle, announced as pressed or not.",
    },
    {
      name: "type",
      type: '"submit"',
      description: "Submits the form it's in, instead of `onClick`.",
    },
    { name: "onClick", type: "(event) => void", description: "What it does." },
    {
      name: "disabled",
      type: "boolean",
      default: "false",
      description: "Faded and not pressed, e.g. a Section's arrow with no section that way.",
    },
    { name: "class", type: "Class", description: "For position." },
  ],
  semantics: [
    "A `<button>` named by `aria-label`, as it holds only an icon.",
    "Its tooltip opens on hover, focus and long-press, through `interestfor`.",
  ],
  dos: ["Use it where space is short and the icon is well known, e.g. in a row of a list."],
  donts: ["Don't use it for a view's main action: a Button with text is clearer."],
} satisfies Doc;
