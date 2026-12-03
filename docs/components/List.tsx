import type { Doc } from "../src/docs";

export default {
  group: "Content",
  description: "A card of rows, divided by lines.",
  imports: 'import List, { Empty } from "sparks/List";\nimport Row from "sparks/Row";',
  enforces: [
    "Rows' corners are concentric with the list's.",
    "A row's meta moves under its text when there isn't room for both.",
  ],
  props: [
    {
      name: "children",
      type: "JSX.Element",
      description: "Rows, or an `Empty` saying why there are none.",
    },
    { name: "class", type: "Class", description: "For size and position." },
  ],
  accessibility: [
    "It's a `<ul>` with `role=\"list\"`, so it's read as a list even without bullets.",
  ],
} satisfies Doc;
