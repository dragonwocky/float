import type { Doc } from "../client/docs";

export default {
  group: "Editors",
  description:
    "Formatted text in an Editor, with headings, lists, links, images and your own components.",
  summary:
    "Use it as an Editor's child, for what's read as text, e.g. an email or an article. It's TipTap, drawn as float's text is and loaded when it's first shown. Its value is text in Comark, which is Markdown with components, or TipTap's JSON. Markdown typed into it is formatted, e.g. `**bold**`, and `/` at a line's start or after a space opens a menu of what the line can be or have put in it, filtered by what's typed after it. A component is written as `::callout{tone=\"info\"}` around its children, or `:merge-field{field=\"name\"}` in a line. Double-click one, or press Enter on it, to change its props. Given the current version to `merge`, its changes are resolved as code, as in a CodeEditor.",
  imports: 'import { type EditorComponents, RichEditor, type RichText } from "@dragonwocky/float";',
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
      description:
        "Its text, in Comark. It stays as it's written until it's edited formatted, then is written in one style. What can't be held as formatted text, e.g. a table, HTML or a component that isn't in `components`, is kept as its source, in a dashed box that can be typed in.",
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
        "In place of `value`, its text as TipTap's JSON, to store as it is; it takes one or the other, and `toComark` and `fromComark` turn each into the other. One with a component that isn't in `components` throws, rather than losing it.",
    },
    {
      name: "setJson",
      type: "(json: RichText) => void",
      description: "Called with it as it's edited, in place of `setValue`.",
    },
    {
      name: "merge",
      type: "string",
      description:
        "With `value`, the current version, which `value` is merged into as incoming, as on a CodeEditor. Its changes are shown as code to resolve, as formatted text can't hold both sides, and it's formatted again once they are.",
    },
    { name: "placeholder", type: "string", description: "Shown while it's empty." },
    {
      name: "components",
      type: "Record<string, EditorComponent>",
      description:
        "Your own, in its Insert and slash menus, by the names they have in it: `{ label, description?, icon?, kind, props, component }`. `description` is under its label in those menus, and `icon` draws its icon beside it, e.g. `() => <InfoCircleIcon />`; without one, it's a widget's. Read once. A `container`'s children are edited in place, a `block` has none, and `inline` sits in a line of text. `component` draws it, given its props, and its children if it's a container.",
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
  ],
} satisfies Doc;
