import type { Doc } from "../client/docs";

export default {
  group: "Editors",
  description: "A field for code or formatted text, or for several of them, on a tab each.",
  summary:
    "Use it where people write code, e.g. a config, or formatted text, e.g. an article. For plain text, use Textarea.\n\nIt edits its children: a CodeEditor, a RichEditor, or several of each, e.g. a file each, on a tab each. Give two the same value to edit text formatted and as its source, and add a View to preview it. It takes a Frame's children too, e.g. a Code to read beside what's edited.\n\nIts form can't be submitted while any of them has an error, whichever tab is shown.",
} satisfies Doc;
