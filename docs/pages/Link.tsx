import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description: "A link in a sentence.",
  design: [
    "Underlined, so it's told apart from text by more than colour; the underline thickens on hover.",
  ],
  props: [
    { name: "href", type: "string", description: "Where it goes." },
    { name: "children", type: "JSX.Element", description: "Words that say where it goes." },
    { name: "class", type: "Class", description: "Recommended for position only." },
  ],
  semantics: [
    "An `<a>`, so it opens in a new tab, copies as a URL, and works without script.",
    "Its words are its name, so they should make sense out of the sentence.",
  ],
  dos: ['Link the words that say where it goes, e.g. "see the billing settings".'],
  donts: ['Don\'t link "here" or "click here".'],
} satisfies Doc;
