import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description: "A block of code, highlighted, with a button to copy it.",
  imports: 'import { Code } from "sparks";',
  design: ["Its colours follow the page's theme.", "Long lines scroll rather than wrap."],
  props: [
    { name: "code", type: "string", description: "The code." },
    {
      name: "lang",
      type: "string",
      description:
        'Any language rangi knows, e.g. `"tsx"`, `"yaml"` or `"sh"`. None leaves it plain.',
    },
    {
      name: "languages",
      type: "ShjLanguages",
      description: "Grammars of your own, by name, for `lang`.",
    },
    { name: "class", type: "Class", description: "For size and position." },
  ],
  semantics: [
    "A `<pre><code>`, read as it is: colours are CSS highlights, which add no elements, and the code is plain where they're missing.",
    "Focusable, so long lines scroll with the keyboard.",
    "Copying is announced.",
  ],
} satisfies Doc;
