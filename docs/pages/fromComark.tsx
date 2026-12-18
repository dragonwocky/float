import type { Doc } from "../client/docs";

export default {
  group: "Utilities",
  description: "Reads Comark as a RichEditor's `json`.",
  summary:
    "Use it to store text as JSON, e.g. to import Markdown files.\n\nWhat a RichEditor can't format, e.g. a callout, HTML other than `<kbd>`, `<mark>`, `<sub>` and `<sup>`, or a component that isn't in `components`, becomes a `comark` node of its source. Front matter goes on the doc's `attrs`. `toComark` writes both back as they were, and the rest in one style, e.g. `-` for every list.",
  exports: [
    {
      name: "fromComark",
      type: "(text: string, components?: EditorComponents) => Promise<RichText>",
      description:
        "Reads Comark, or any Markdown, with its RichEditor's `components`. Its parser loads on the first call.",
    },
  ],
} satisfies Doc;
