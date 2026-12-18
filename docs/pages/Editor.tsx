import type { Doc } from "../client/docs";

export default {
  group: "Editors",
  description: "A field for code or formatted text, or for several of them, on a tab each.",
  summary:
    "Use it where people write code, e.g. a config or a query, or text that needs headings, lists, links or images, e.g. an email or an article; use Textarea for plain text. What it edits are its children: a CodeEditor, a RichEditor, or any number of both, each with a value of its own, e.g. a file each. Give two the same value to edit one text formatted and as its source, and add a View to preview it. It takes a Frame's children too, e.g. a Code beside what's edited, to read. Its form can't be submitted while there's an error in any of them, whichever tab is shown.",
  props: [
    {
      name: "children",
      type: "JSX.Element",
      description:
        "CodeEditors and RichEditors, and Codes and Views beside them. With more than one, each has a tab, in their order.",
    },
    { name: "label", type: "string", description: "What it's for, e.g. a file name." },
    {
      name: "hideLabel",
      type: "boolean",
      description: "For screen readers only, e.g. when its file's name says what it is.",
    },
    {
      name: "optional",
      type: "boolean",
      default: "false",
      description: 'Says it can be left empty, with "Optional" after the label.',
    },
    {
      name: "hint",
      type: "string",
      description: "How to fill it in, under it, kept with an error.",
    },
    {
      name: "error",
      type: "string",
      description:
        "What's wrong with it as a whole and how to fix it, under its hint; a CodeEditor's `errors` are at a place in it.",
    },
    {
      name: "tab",
      type: "string",
      description: "The `name` of the one shown; unset, it keeps that itself, from the first.",
    },
    {
      name: "setTab",
      type: "(name: string) => void",
      description: "Called with the one whose tab is pressed.",
    },
    { name: "disabled", type: "boolean", description: "Fades it to half." },
    {
      name: "actions",
      type: "JSX.Element",
      description: "Small Buttons at the end of its header, beside the copy button, as on a Frame.",
    },
    {
      name: "footer",
      type: "JSX.Element",
      description: "A bar under it, e.g. a field and a button to save what's in it.",
    },
    { name: "class", type: "Class", description: "For size and position." },
  ],
} satisfies Doc;
