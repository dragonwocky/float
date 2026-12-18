import type { Doc } from "../client/docs";

export default {
  group: "Editors",
  description: "A field for code or formatted text, or for several of them, on a tab each.",
  summary:
    "Use it where people write code, e.g. a config or a query, or text that needs headings, lists, links or images, e.g. an email or an article; use Textarea for plain text. What it edits are its children: a CodeEditor, a RichEditor, or any number of both, each with a value of its own, e.g. a file each. Give two the same value to edit one text formatted and as its source, and add a View to preview it. It takes a Frame's children too, e.g. a Code beside what's edited, to read. Its form can't be submitted while there's an error in any of them, whichever tab is shown.",
} satisfies Doc;
