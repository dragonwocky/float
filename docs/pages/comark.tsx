import type { Doc } from "../client/docs";

export default {
  group: "Utilities",
  description: "A RichEditor's value written as Comark: Markdown with components.",
  summary:
    "Use it to keep or send what's written as text, e.g. in a repository or to a renderer. `@dragonwocky/float/comark` has it alone, needing no browser, so a server can use it. Component names are in kebab case, e.g. `mergeField` is `merge-field`, and props that aren't plain strings are JSON, e.g. `:count='2'`. Parse it with Comark's `autoClose: false`, as finishing what looks incomplete is for text that's still streaming.",
  imports: 'import { toComark, type RichText } from "@dragonwocky/float/comark";',
  props: [
    {
      name: "toComark",
      type: "(doc: RichText) => string",
      description:
        "Writes a RichEditor's value as Comark. Empty paragraphs are left out, as Markdown has none.",
    },
    {
      name: "RichText",
      type: "{ type, attrs?, content?, marks?, text? }",
      description:
        "A RichEditor's value: TipTap's JSON. A component is a node whose `type` is its name and `attrs` its props.",
    },
  ],
} satisfies Doc;
