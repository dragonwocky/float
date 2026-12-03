import type { Doc } from "../src/docs";

export default {
  group: "Typography",
  description: "A block of code, highlighted, with a button to copy it.",
  imports: 'import Code from "sparks/Code";',
  enforces: [
    "Its colours follow the page's theme, light or dark.",
    "Long lines scroll rather than wrap, so code keeps its shape.",
  ],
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
  accessibility: [
    "It's a `<pre><code>`, so screen readers read the code as it is; colour adds nothing they miss.",
    "It's focusable, so long lines scroll with the keyboard.",
    "Copying is announced, and the button says Copied for a moment.",
    "Colours use the CSS Custom Highlight API, which adds no elements; where it's missing, the code is plain.",
  ],
} satisfies Doc;
