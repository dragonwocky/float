import { Editor, RichEditor } from "@dragonwocky/float";
import { createSignal } from "solid-js";

// a teal bar, so the image needs no file
const image =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUAAAAAwCAIAAADvpzSIAAAAhElEQVR42u3TQQkAAAgEwQth/6cZjOffBsLAJFjY1DTwVCQAAwMGBgwMBgYMDBgYMDAYGDAwYGAwMGBgwMCAgcHAgIEBAwMGBgMDBgYMDAYGDAwYGDAwGBgwMGBgwMBgYMDAgIHBwICBAQMDBgYDAwYGDAwGVgEMDBgYMDAYGDAwYGDgWp1HvQvt7zR1AAAAAElFTkSuQmCC";

// stands in for storing it on a server
const upload = async (file: File) => URL.createObjectURL(file);

export default function FormattedText() {
  const [text, setText] = createSignal(`---
title: Every kind of Markdown
---

# Formatted as rich text

Paragraphs with **bold**, *italic*, ~~struck~~ and \`inline code\`, [a link](https://example.com "Its title"), [a reference link][ref], and :sparkles: emoji.\\
After a line break.

==Highlighted== text, H~2~O and E = mc^2^, and keys, as <kbd>⌘</kbd> <kbd>K</kbd>.

## Lists

- Bulleted
  - Nested
1. Numbered
2. In order

Or from any number:

7. Seven
8. Eight

- [x] A task, done
- [ ] One to do

### Quotes, code and tables

> Words from somewhere else.

\`\`\`ts
const answer: number = 42;
\`\`\`

| Left | Centre | Right |
| :-- | :-: | --: |
| a | **b** | 1 |

![An image, alone on its line](${image})

___

# Kept as Comark

#### A fourth-level heading

> [!NOTE]
> A callout.

- [ ] A task list
- with an item that isn't a task

A paragraph with <u>other HTML</u> in it.

A paragraph with attributes {.big}

An ![image](/image.png) within a line.

A footnote[^1].

[^1]: Its note.

::unknown-component{prop="value"}
Its content.
::

# Shown as typed

$Math$, and a definition list:

Term
: Its definition

[ref]: https://example.com
`);
  return (
    <Editor
      label="Article"
      hint="Type / for a menu, or Markdown, e.g. # for a heading. Drag a table's row or column by its handle, or click the handle for more."
    >
      <RichEditor value={text()} setValue={setText} upload={upload} />
    </Editor>
  );
}
