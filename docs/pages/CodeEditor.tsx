import type { Doc } from "../client/docs";

export default {
  group: "Editors",
  description: "Code in an Editor, highlighted as it's typed.",
  summary:
    "Use it as an Editor's child, for what's written as it is, e.g. a config, or the source of formatted text. It can have warnings pointed out, and given the current version to `merge`, e.g. the one saved, it shows each change in its value, the incoming, to keep the current or incoming side of, and can't be saved by its form until they're resolved. To show changes to read, as + and − lines, use Code's `diff`.",
  imports: 'import { CodeEditor, type Mark, type Warning } from "@dragonwocky/float";',
  props: [
    {
      name: "name",
      type: "string",
      description:
        "Above it, inside the border, e.g. `compose.yaml`; with others in its Editor, on its tab, so each needs one.",
    },
    {
      name: "icon",
      type: "JSX.Element",
      description: "Before its name on its tab, e.g. its tool's logo.",
    },
    {
      name: "value",
      type: "string",
      description: "Its code; unset, it keeps what's typed itself.",
    },
    {
      name: "setValue",
      type: "(value: string) => void",
      description: "Called with it as it's edited.",
    },
    {
      name: "merge",
      type: "string",
      description:
        "The current version, e.g. the one saved, which `value` is merged into as incoming: each change between them is shown in the text, between git's conflict markers, the current side above and the incoming below, with Keep current and Keep incoming on their markers; the value is given each change once all are resolved, and its form can't be submitted until they are. Without it, conflict markers are text like any other.",
    },
    { name: "placeholder", type: "string", description: "Shown while it's empty." },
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
  ],
} satisfies Doc;
