import type { Doc } from "../src/docs";

export default {
  group: "Layout and type",
  description: "Sizes an icon to its text, and centres it on the text's first line.",
  enforces: [
    "Icons are the size of the text beside them, so they scale with it.",
    "An icon is as tall as its text's capitals, so beside wrapped text it centres on the first line, and in a sentence it sits on the baseline.",
    "It never shrinks when its text is long.",
  ],
  props: [
    {
      name: "label",
      type: "string",
      description:
        "What the icon means, for an icon that isn't explained by text beside it. Unset, it's decorative.",
    },
    {
      name: "children",
      type: "JSX.Element",
      description: "An `<svg>` icon, e.g. from `@lucide/solid`.",
    },
  ],
  accessibility: [
    "Without a `label` it's hidden from screen readers, as the text beside it says what it means.",
    "With one, it's announced as an image with that name.",
    "Icons are drawn in the text's colour, so they keep its contrast in both colour schemes.",
  ],
  donts: ["Don't label an icon that sits beside text saying the same thing: it's read twice."],
} satisfies Doc;
