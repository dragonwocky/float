import type { Doc } from "../src/docs";

export default {
  group: "Content",
  description: "A row of a List: a link, a button, or neither.",
  props: [
    { name: "href", type: "string", description: "Makes it a link." },
    { name: "onClick", type: "(event) => void", description: "Makes it a button." },
    { name: "icon", type: "JSX.Element", description: "Before its text." },
    { name: "meta", type: "JSX.Element", description: "After its text, e.g. a Badge or a date." },
    { name: "children", type: "JSX.Element", description: "Its text, truncated to one line." },
    { name: "class", type: "Class", description: "On its link or button." },
  ],
  accessibility: [
    "It's an `<li>` around an `<a>`, `<button>` or `<div>`, so a row's action is reached with Tab.",
    "It's 44px tall, over the minimum target.",
  ],
} satisfies Doc;
