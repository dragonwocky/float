import type { Doc } from "../client/docs";

export default {
  description: "Writes a RichEditor's `json` as Comark, and reads it back.",
  summary:
    "Use it to store or send text as [Comark](https://comark.dev), e.g. in a repository, or to import Markdown files as JSON. A RichEditor given `value` does this itself.\n\nWhat a RichEditor can't format, e.g. a callout, HTML other than `<kbd>`, `<mark>`, `<sub>` and `<sup>`, or a component that isn't in `components`, is read as a `comark` node of its source. Front matter goes on the doc's `attrs`. `toComark` writes both back as they were, and the rest in one style, e.g. `-` for every list.\n\nOn a server, import it from `@dragonwocky/float/comark`, which needs no browser. Component names are written in kebab case, e.g. `mergeField` as `merge-field`, and props that aren't strings as JSON, e.g. `:count='2'`. To parse Comark yourself, set `autoClose: false`, which is for text that's still streaming.",
  imports: 'import { fromComark, toComark, type RichText } from "@dragonwocky/float/comark";',
  exports: [
    {
      name: "fromComark",
      type: "(text: string, components?: EditorComponents) => Promise<RichText>",
      description:
        "Reads Comark, or any Markdown, with its RichEditor's `components`. Its parser loads on the first call.",
    },
    {
      name: "toComark",
      type: "(doc: RichText) => string",
      description:
        "Writes a RichEditor's `json` as Comark, without empty paragraphs, which Markdown can't hold.",
    },
    {
      name: "RichText",
      type: "{ type, attrs?, content?, marks?, text? }",
      description:
        "A RichEditor's `json`, TipTap's. A component's `type` is its name, and its `attrs` its props.",
    },
  ],
} satisfies Doc;
