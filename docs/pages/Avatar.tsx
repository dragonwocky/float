import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description:
    "Someone's picture, or their initials on a colour of their own until it loads or if it fails.",
  summary:
    "Use it beside someone's name, e.g. in a row or a comment: it shows their initials, on a colour from their name, until their picture loads, or if it's missing. Give it `labelled` when it stands alone, without their name beside it.",
  imports: 'import { Avatar } from "@dragonwocky/float";',
  props: [
    {
      name: "name",
      type: "string",
      description:
        "Their name, whose first and last initials it shows, and whose colour it's given.",
    },
    { name: "picture", type: "string", description: "Their picture's URL." },
    {
      name: "labelled",
      type: "boolean",
      default: "false",
      description: "Read out by their name, for when it isn't beside it, e.g. alone in a cell.",
    },
    {
      name: "size",
      type: '"small" | "large"',
      description:
        "Small is 16px, an icon's size, e.g. a Profile among a Sidebar's links; large is 40px, beside a name and a line under it, e.g. a comment's author; 20px otherwise.",
    },
    { name: "class", type: "Class", description: "For position." },
  ],
} satisfies Doc;
