import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "A field for code, highlighted as it's typed, which can point out warnings.",
  imports: 'import { CodeEditor, type Warning, type Mark } from "@dragonwocky/float";',
  design: [
    "Its colours, and its filename, tabs and copy button, match Code's.",
    "Indentation and runs of spaces show as dots, unless `spaces` is false.",
    "Warnings are underlined in red and listed under it.",
    "An actions bar can attach fields and buttons to the bottom of the editor.",
    "Changes left between git's conflict markers are tinted by side and warned on, and the field is invalid until each is resolved, so its form can't be saved. Buttons keep one side of the change at the caret; `withConflicts(before, after)` merges two versions this way, before's lines above each `=======` and after's below.",
  ],
  props: [
    { name: "label", type: "string", description: "What the code is, e.g. a file name." },
    { name: "value", type: "string", description: "The code." },
    {
      name: "setValue",
      type: "(value: string) => void",
      description: "Called as it's typed into.",
    },
    {
      name: "toolbar",
      type: "JSX.Element",
      description: "Controls shown beside the copy button in the editor header.",
    },
    {
      name: "actions",
      type: "JSX.Element",
      description: "Fields and buttons shown in an actions bar attached to the editor.",
    },
    {
      name: "lang",
      type: "string",
      description: 'Any language rangi knows, e.g. "yaml", as on Code.',
    },
    {
      name: "languages",
      type: "ShjLanguages",
      description: "Grammars of your own, by name, as on Code.",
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
        "`{ start, end, title, detail }`, where detail marks code with backticks: underlined and listed in red. In a form, each stops it being submitted.",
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
      name: "lineNumbers",
      type: "boolean",
      default: "true",
      description: "A gutter of line numbers beside the code, which stays put as it scrolls.",
    },
    {
      name: "renderSpaces",
      type: "boolean",
      default: "true",
      description: "Indentation, trailing spaces and runs of them shown as dots.",
    },
    {
      name: "filename",
      type: "string",
      description: "Shown above the code, inside its border, e.g. `compose.yaml`.",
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
    { name: "class", type: "Class", description: "For size and position." },
  ],
  semantics: [
    "A `<textarea>` over a coloured copy, so typing, selection, undo and screen readers work as in any field.",
    "Tab indents; Escape, then Tab, moves on, so it's never a keyboard trap.",
    "Warnings describe the field; one under the caret or pointer opens with its detail.",
    "Copying is announced.",
    "Actions remain after the code field in the reading and tab order.",
  ],
} satisfies Doc;
