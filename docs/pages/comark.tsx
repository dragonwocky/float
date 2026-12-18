import type { Doc } from "../client/docs";

export default {
  group: "Utilities",
  description: "Writes a RichEditor's `json` as Comark, Markdown with components.",
  summary:
    "Use it to store or send text, e.g. in a repository. A RichEditor given `value` does this itself.\n\nOn a server, import it from `@dragonwocky/float/comark`, which needs no browser. Component names are written in kebab case, e.g. `mergeField` as `merge-field`, and props that aren't strings as JSON, e.g. `:count='2'`. To parse Comark yourself, set `autoClose: false`, which is for text that's still streaming.",
  imports: 'import { fromComark, toComark, type RichText } from "@dragonwocky/float/comark";',
  exports: [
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
