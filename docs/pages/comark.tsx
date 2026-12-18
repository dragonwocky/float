import type { Doc } from "../client/docs";

export default {
  group: "Utilities",
  description: "A RichEditor's `json` written as Comark, Markdown with components, and read back.",
  summary:
    "Use it to keep or send what's written as text, e.g. in a repository or to a renderer; a RichEditor given `value` does this itself. `@dragonwocky/float/comark` has it and `fromComark` alone, needing no browser, so a server can use them. Component names are in kebab case, e.g. `mergeField` is `merge-field`, and props that aren't plain strings are JSON, e.g. `:count='2'`. To parse it yourself, set Comark's `autoClose: false`, as finishing what looks incomplete is for text that's still streaming.",
  imports: 'import { fromComark, toComark, type RichText } from "@dragonwocky/float/comark";',
  exports: [
    {
      name: "toComark",
      type: "(doc: RichText) => string",
      description:
        "Writes a RichEditor's `json` as Comark. Empty paragraphs are left out, as Markdown has none.",
    },
    {
      name: "RichText",
      type: "{ type, attrs?, content?, marks?, text? }",
      description:
        "A RichEditor's `json`, which is TipTap's. A component is a node whose `type` is its name and `attrs` its props.",
    },
  ],
} satisfies Doc;
