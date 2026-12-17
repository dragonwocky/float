import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "A field for formatted text, which can hold an app's own components.",
  summary:
    'Use it for text that needs headings, lists, links or images, e.g. an email or an article; use Textarea for plain text. It\'s TipTap, drawn as float\'s text is. Its value is TipTap\'s JSON, to store as it is, or text in Comark, which is Markdown with components. Given the same text, a CodeEditor can have it on one tab, its source on another and a Comark of it on a third. Markdown typed into it is formatted, e.g. `**bold**`. A component is written as `::callout{tone="info"}` around its children, or `:merge-field{field="name"}` in a line. Double-click one, or press Enter on it, to change its props.',
  imports: 'import { RichEditor, type EditorComponents, type RichText } from "@dragonwocky/float";',
  props: [
    { name: "label", type: "string", description: "What to write." },
    {
      name: "hideLabel",
      type: "boolean",
      description: "For screen readers only, when where it sits says what it is.",
    },
    {
      name: "optional",
      type: "boolean",
      default: "false",
      description: 'Says it can be left empty, with "Optional" after the label.',
    },
    {
      name: "value",
      type: "RichText",
      description:
        "What's in it, as TipTap's JSON; empty if left out. One with a component that isn't in `components` throws, rather than losing it.",
    },
    {
      name: "setValue",
      type: "(value: RichText) => void",
      description: "Called as it's edited.",
    },
    {
      name: "comark",
      type: "string",
      description:
        "In place of `value`, the same as text in Comark. It stays as it's written until it's edited, then is written in one style. What can't be held as formatted text, e.g. a table, HTML or a component that isn't in `components`, is kept as its source, in a dashed box that can be typed in.",
    },
    {
      name: "setComark",
      type: "(comark: string) => void",
      description: "Called with the text as it's edited.",
    },
    {
      name: "components",
      type: "Record<string, EditorComponent>",
      description:
        "Your own, in its Insert menu, by the names they have in its value: `{ label, kind, props, component }`. Read once. A `container`'s children are edited in place, a `block` has none, and `inline` sits in a line of text. `component` draws it, given its props, and its children if it's a container.",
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
      description: "What's wrong with it and how to fix it, under its hint.",
    },
    { name: "disabled", type: "boolean", description: "Fades it to half." },
    { name: "class", type: "Class", description: "On its box, whose text scrolls past 40rem." },
  ],
} satisfies Doc;
