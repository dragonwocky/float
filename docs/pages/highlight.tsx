import type { Doc } from "../client/docs";

export default {
  group: "Utilities",
  description:
    "Colours code with the CSS Custom Highlight API, as Code and CodeEditor do, for your own blocks.",
  imports: 'import { numbers, paint, type Mark } from "sparks";',
  props: [
    {
      name: "paint",
      type: "(node: Text, code: string, opt: { lang?, languages?, marks? }) => { ranges, clear }",
      description:
        "Colours a text node: its tokens, if it has a language, then its marks over them. Returns each mark's `Range`, and `clear` to remove them all.",
    },
    {
      name: "Mark",
      type: '{ start, end, type: token | "warning" | "space", priority? }',
      description: "A stretch of the code to colour, e.g. a warning's underline.",
    },
    {
      name: "numbers",
      type: "string",
      description: "The colour of a gutter's line numbers, as `light-dark()`.",
    },
  ],
  design: ["GitHub's colours, light or dark as the page is."],
  semantics: [
    "Colours never change the text, so it's read and copied as written; without the API it's left uncoloured.",
  ],
} satisfies Doc;
