import type { Doc } from "../client/docs";

export default {
  group: "Lists and tables",
  description: "A row of a List: a link, a button, or neither.",
  summary:
    "Use one for each thing in a List. Its text is truncated to a line, with an icon before it and anything after it, e.g. a Badge or a date.",
  props: [
    { name: "href", type: "string", description: "Makes it a link." },
    { name: "onClick", type: "(event) => void", description: "Makes it a button." },
    { name: "icon", type: "JSX.Element", description: "Before its text, e.g. a Solar icon." },
    { name: "meta", type: "JSX.Element", description: "After its text, e.g. a Badge or a date." },
    { name: "children", type: "JSX.Element", description: "Its text." },
    { name: "class", type: "Class", description: "On the row." },
  ],
} satisfies Doc;
