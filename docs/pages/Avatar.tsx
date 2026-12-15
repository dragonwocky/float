import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description: "Someone's picture, or their initial until it loads or if it fails.",
  summary:
    "Use it beside someone's name, e.g. in a row or a comment: it shows their initial until their picture loads, or if it's missing. Give it `labelled` when it stands alone, without their name beside it.",
  props: [
    { name: "name", type: "string", description: "Their name, whose initial it shows." },
    { name: "picture", type: "string", description: "Their picture's URL." },
    {
      name: "labelled",
      type: "boolean",
      default: "false",
      description: "Read out by their name, for when it isn't beside it, e.g. alone in a cell.",
    },
    { name: "class", type: "Class", description: "For position." },
  ],
} satisfies Doc;
