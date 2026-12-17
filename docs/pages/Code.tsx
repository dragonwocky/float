import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description: "A block of code, highlighted, with a button to copy it.",
  summary:
    "Use it to show code to read or copy, e.g. a snippet in docs or a generated config. Give it a `diff` to compare two versions, and `warnings` to point out lines.",
  imports: 'import { Code, type Warning, type Mark } from "@dragonwocky/float";',
  props: [
    { name: "value", type: "string", description: "The code." },
    {
      name: "diff",
      type: "string",
      description: "An earlier version, compared inline when its action is pressed.",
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
      type: "Warning[]",
      description: "The same shape, for advice: in blue.",
    },
    {
      name: "filename",
      type: "string",
      description: "Shown above the code, inside its border, with the copy button beside it.",
    },
    {
      name: "files",
      type: "{ name: string; icon?: JSX.Element; content?: () => JSX.Element }[]",
      description:
        "Each a tab above the code, `filename` the one shown by its `name`, e.g. a compose file and its Caddyfile, with an `icon` before it, e.g. its tool's logo. Swap the code as it changes. One with `content` shows that in place of the code, e.g. a Comark of the same text.",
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
    { name: "class", type: "Class", description: "For size and position." },
  ],
} satisfies Doc;
