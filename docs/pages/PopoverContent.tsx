import type { Doc } from "../client/docs";

export default {
  group: "Overlays",
  description: "What a Popover opens.",
  summary:
    "Use it after a Popover's PopoverTrigger, so it's read next. It's padded 16px; give it a width with `class`.",
  props: [
    { name: "label", type: "string", description: "Names it, for screen readers." },
    {
      name: "children",
      type: "JSX.Element",
      description: "What it opens, e.g. a few filters or a short form.",
    },
    { name: "class", type: "Class", description: "Its size, e.g. `w-72`." },
  ],
} satisfies Doc;
