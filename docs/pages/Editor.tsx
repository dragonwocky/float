import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "A field for code or formatted text, or both of the same text, on a tab each.",
  summary:
    'Use it where people write code, e.g. a config or a query, or text that needs headings, lists, links or images, e.g. an email or an article; use Textarea for plain text. Code is highlighted as it\'s typed, can have warnings pointed out, and can\'t be saved by its form while there are changes left between git\'s conflict markers; `withConflicts(before, after)` merges two versions this way. Formatted text, with `mode="rich"`, is TipTap, drawn as float\'s text is and loaded when it\'s first shown. Its value is text in Comark, which is Markdown with components, so a tab each can edit it formatted, edit its source and preview it. Markdown typed into it is formatted, e.g. `**bold**`. A component is written as `::callout{tone="info"}` around its children, or `:merge-field{field="name"}` in a line. Double-click one, or press Enter on it, to change its props.',
  imports:
    'import { Editor, type EditorComponents, type Mark, type RichText, type Warning } from "@dragonwocky/float";',

  props: [
    { name: "label", type: "string", description: "What it's for, e.g. a file name." },
    {
      name: "hideLabel",
      type: "boolean",
      description: "For screen readers only, e.g. when its `filename` says what it is.",
    },
    {
      name: "optional",
      type: "boolean",
      default: "false",
      description: 'Says it can be left empty, with "Optional" after the label.',
    },
    {
      name: "mode",
      type: '"code" | "rich"',
      default: '"code"',
      description: "Whether its text is edited as it's written, or formatted. A file's own wins.",
    },
    {
      name: "value",
      type: "string",
      description:
        "Its code, or formatted text in Comark. That stays as it's written until it's edited formatted, then is written in one style. What can't be held as formatted text, e.g. a table, HTML or a component that isn't in `components`, is kept as its source, in a dashed box that can be typed in.",
    },
    {
      name: "setValue",
      type: "(value: string) => void",
      description: "Called with it as it's edited.",
    },
    {
      name: "json",
      type: "RichText",
      description:
        "In place of `value`, formatted text as TipTap's JSON, to store as it is. It's only edited formatted, whatever the `mode`. One with a component that isn't in `components` throws, rather than losing it.",
    },
    {
      name: "setJson",
      type: "(json: RichText) => void",
      description: "Called with it as it's edited formatted, along with any `setValue`.",
    },
    {
      name: "files",
      type: '{ name: string; icon?: JSX.Element; mode?: "code" | "rich"; content?: () => JSX.Element }[]',
      description:
        "Each a tab above it, e.g. one text formatted and as its source, or a compose file and its Caddyfile, with an `icon` before its name, e.g. its tool's logo. One with `content` shows that in place of the text, e.g. a Comark of it. Changes left to resolve are shown as code, whatever the tab.",
    },
    {
      name: "filename",
      type: "string",
      description:
        "Shown above it, inside its border, e.g. `compose.yaml`. With `files`, the one shown, by its `name`; unset, it keeps that itself, from the first.",
    },
    {
      name: "setFilename",
      type: "(filename: string) => void",
      description: "Called with the tab pressed, e.g. to swap `value` and `lang` for that file's.",
    },
    {
      name: "components",
      type: "Record<string, EditorComponent>",
      description:
        "Your own, in formatted text's Insert menu, by the names they have in it: `{ label, kind, props, component }`. Read once. A `container`'s children are edited in place, a `block` has none, and `inline` sits in a line of text. `component` draws it, given its props, and its children if it's a container.",
    },
    {
      name: "components.props",
      type: "Record<string, EditorProp>",
      description:
        "A component's settings, each a field in the dialog that edits it: `{ label, hint?, optional?, type?, options?, default? }`. `type` is `string`, `number` or `boolean`, and `options` are a string's choices. One left empty is `null`.",
    },
    {
      name: "upload",
      type: "(file: File) => Promise<string>",
      description:
        "Stores an image and resolves to its address; one that throws can be tried again. Without it, images are added by address alone.",
    },
    { name: "placeholder", type: "string", description: "Shown while it's empty." },
    {
      name: "hint",
      type: "string",
      description: "How to fill it in, under it, kept with an error.",
    },
    {
      name: "error",
      type: "string",
      description:
        "What's wrong with it as a whole and how to fix it, under its hint; `errors` are at a place in it.",
    },
    { name: "disabled", type: "boolean", description: "Fades it to half." },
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
    { name: "class", type: "Class", description: "For size and position." },
  ],
} satisfies Doc;
