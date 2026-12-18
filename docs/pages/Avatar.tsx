import type { Doc } from "../client/docs";

export default {
  group: "Images",
  description: "Someone's picture, or their initials until it loads or if it fails.",
  summary:
    "Use it beside someone's name, e.g. in a row or a comment: it shows their initials until their picture loads, or if it's missing. Give it `labelled` when it stands alone, without their name beside it.",
  imports: 'import { Avatar } from "@dragonwocky/float";',
} satisfies Doc;
