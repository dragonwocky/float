import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description: "A link in a sentence.",
  summary:
    "Use it for a link within a sentence; use a Button for an action. Its words are its name, so they should make sense out of the sentence.",
  props: [
    { name: "href", type: "string", description: "Where it goes." },
    { name: "children", type: "JSX.Element", description: "Words that say where it goes." },
    { name: "class", type: "Class", description: "Recommended for position only." },
  ],
} satisfies Doc;
