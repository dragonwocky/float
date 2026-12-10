import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description: "A block of code, highlighted, with a button to copy it.",
  imports: 'import { Code, type Warning, type Mark } from "@dragonwocky/float";',
  design: [
    "Its colours follow the page's theme, and match CodeEditor's.",
    "Long lines scroll rather than wrap.",
    "Warnings are underlined in red and listed under it.",
    "When `diff` is given, an action toggles an inline, syntax-highlighted comparison.",
    "In the diff, each line is numbered as it is in its own version, and copying copies the diff.",
  ],
  props: [
    { name: "code", type: "string", description: "The code." },
    {
      name: "diff",
      type: "string",
      description: "An earlier version, compared inline when its action is pressed.",
    },
    {
      name: "showTrailingNewline",
      type: "boolean",
      default: "false",
      description: "Show the final empty line when the code ends with a newline.",
    },
    {
      name: "lang",
      type: "string",
      description:
        'Any language rangi knows, e.g. `"tsx"`, `"yaml"` or `"sh"`. None leaves it plain.',
    },
    {
      name: "languages",
      type: "ShjLanguages",
      description: "Grammars of your own, by name, for `lang`.",
    },
    {
      name: "marks",
      type: "(code: string) => Mark[]",
      description:
        "Stretches to colour as a token type over the language's, e.g. variables: `{ start, end, type, priority? }`.",
    },
    {
      name: "errors",
      type: "Warning[]",
      description:
        "`{ start, end, title, detail }`, where detail marks code with backticks: underlined and listed in red.",
    },
    {
      name: "warnings",
      type: "Warning[]",
      description: "The same shape, for what's allowed but probably wrong: in yellow.",
    },
    {
      name: "infos",
      type: "Info[]",
      description: "The same shape, for advice: in blue.",
    },
    {
      name: "filename",
      type: "string",
      description: "Shown above the code, inside its border, with the copy button beside it.",
    },
    {
      name: "files",
      type: "string[]",
      description:
        "Each a tab above the code, `filename` the one shown, e.g. a compose file and its Caddyfile. Swap the code as it changes.",
    },
    {
      name: "setFilename",
      type: "(filename: string) => void",
      description: "Called with the tab pressed.",
    },
    {
      name: "lineNumbers",
      type: "boolean",
      default: "true",
      description: "A gutter of line numbers beside the code, which stays put as it scrolls.",
    },
    {
      name: "renderSpaces",
      type: "boolean",
      default: "false",
      description: "Indentation, trailing spaces and runs of them shown as dots.",
    },
    { name: "class", type: "Class", description: "For size and position." },
  ],
  semantics: [
    "A `<pre><code>`, read as it is: colours are CSS highlights, which add no elements, and the code is plain where they're missing.",
    "Focusable, so long lines scroll with the keyboard.",
    "Line numbers and dots are hidden from screen readers and left out of selections and copies.",
    "Warnings describe the code; one under the pointer opens with its detail.",
    "The comparison action is available when `diff` is given and shows added and removed lines.",
    "Copying is announced.",
    "Each file's tab is a button, pressed while its file is shown.",
  ],
} satisfies Doc;
