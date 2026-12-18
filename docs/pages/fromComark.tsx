import type { Doc } from "../client/docs";

export default {
  group: "Utilities",
  description: "Comark read as a RichEditor's `json`.",
  summary:
    "Use it to store what was written as text as JSON, e.g. to import Markdown files. A block that a RichEditor can't hold, e.g. a table, a task list, HTML or a component that isn't in `components`, is a `comark` node of its source, and front matter is on the doc's `attrs`, so `toComark` writes both back as they were. The rest is written in one style, e.g. `-` for a list's `*`.",
  exports: [
    {
      name: "fromComark",
      type: "(text: string, components?: EditorComponents) => Promise<RichText>",
      description:
        "Reads Comark, or any Markdown. `components` are those its RichEditor has. The parser is loaded the first time it's called.",
    },
  ],
} satisfies Doc;
