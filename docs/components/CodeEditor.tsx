import type { Doc } from "../src/docs";

export default {
  group: "Forms",
  description: "A field for code, highlighted as it's typed, which can point out problems.",
  imports:
    'import CodeEditor, { type Problem } from "sparks/CodeEditor";\nimport type { Mark } from "sparks/highlight";',
  enforces: [
    "Its colours follow the page's theme, and match Code's.",
    "Spaces that matter, indentation and runs of them, show as dots.",
    "Problems are underlined in red and listed under it, not shown by colour alone.",
  ],
  props: [
    { name: "label", type: "string", description: "What the code is, e.g. a file name." },
    { name: "value", type: "string", description: "The code." },
    {
      name: "setValue",
      type: "(value: string) => void",
      description: "Called as it's typed into.",
    },
    { name: "lang / languages", type: "string / ShjLanguages", description: "As for Code." },
    {
      name: "marks",
      type: "(code: string) => Mark[]",
      description:
        "Stretches to colour as a token type over the language's, e.g. variables: `{ start, end, type, priority? }`.",
    },
    {
      name: "problems",
      type: "Problem[]",
      description: "`{ start, end, title, detail }`, where detail marks code with backticks.",
    },
    { name: "class", type: "Class", description: "For size and position." },
  ],
  accessibility: [
    "It's a `<textarea>` over a coloured copy, so typing, selecting, undo and screen readers work as in any field.",
    "Tab indents. Escape, then Tab, moves on, so it's never a keyboard trap.",
    "Problems describe the field, and one under the caret or pointer opens with its detail.",
  ],
} satisfies Doc;
