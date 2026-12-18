import type { Doc } from "../client/docs";

export default {
  group: "Progress",
  description: "An icon that spins while something loads.",
  summary:
    "Use it for a wait that's short or of unknown length, e.g. in a button while it saves; use Progress when how far along it is is known, and Skeleton while a page's content loads. It takes the size and colour of the text around it.",
  imports: 'import { Spinner } from "@dragonwocky/float";',
  props: [
    {
      name: "label",
      type: "string",
      default: '"Loading"',
      description:
        'What\'s loading, read out in its place. Give it `""` when text beside it already says.',
    },
    {
      name: "tone",
      type: '"muted" | "subtle" | "accent" | "info" | "success" | "warning" | "danger"',
      description: "Its colour, as Icon's; without one, it's the colour of the text around it.",
    },
    { name: "class", type: "Class", description: "For position." },
  ],
} satisfies Doc;
