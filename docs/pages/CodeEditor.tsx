import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "A field for code, highlighted as it's typed, which can point out warnings.",
  summary:
    "Use it in place of a Textarea where people write code, e.g. a config or a query. It can point out warnings and hold actions under it. Changes left between git's conflict markers must each be resolved before its form can be saved; `withConflicts(before, after)` merges two versions this way.",
  imports: 'import { CodeEditor, type Warning, type Mark } from "@dragonwocky/float";',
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
      type: "Warning[]",
      description: "The same shape, for advice: in blue.",
    },
    {
      name: "lineNumbers",
      type: "boolean",
      default: "true",
      description: "A gutter of line numbers beside the code, which stays put as it scrolls.",
    },
    {
      name: "filename",
      type: "string",
      description: "Shown above the code, inside its border, e.g. `compose.yaml`.",
    },
    {
      name: "files",
      type: "{ name: string; icon?: JSX.Element; content?: () => JSX.Element }[]",
      description:
        "Each a tab above the code, `filename` the one shown by its `name`, e.g. a compose file and its Caddyfile, with an `icon` before it, e.g. its tool's logo. Swap the code as it changes. One with `content` shows that in place of the code, e.g. a RichEditor or a Comark of the same text; changes left to resolve are shown as code all the same.",
    },
    {
      name: "setFilename",
      type: "(filename: string) => void",
      description: "Called with the tab pressed.",
    },
    { name: "class", type: "Class", description: "For size and position." },
  ],
} satisfies Doc;
