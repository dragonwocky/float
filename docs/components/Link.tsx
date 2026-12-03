import type { Doc } from "../src/docs";

export default {
  group: "Typography",
  description: "A link in a sentence.",
  enforces: [
    "It's underlined, so it's told apart from text by more than its colour.",
    "Its underline thickens at once on hover.",
  ],
  props: [
    { name: "href", type: "string", description: "Where it goes." },
    { name: "children", type: "JSX.Element", description: "Words that say where it goes." },
    { name: "class", type: "Class", description: "Recommended for position only." },
  ],
  accessibility: [
    "It's an `<a>`, so it opens in a new tab, copies as a URL, and works without script.",
    "Its words are its name, so they should make sense out of the sentence: screen reader users often list a page's links.",
  ],
  dos: ['Link the words that say where it goes, e.g. "see the billing settings".'],
  donts: ['Don\'t link "here" or "click here".'],
} satisfies Doc;
