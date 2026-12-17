import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description: "Sizes an icon to its text, and centres it on the text's first line.",
  summary:
    "Use it to put an icon beside text, e.g. in a row or a link: it takes the text's size and colour, and sits on its first line. Give it a `label` when there's no text to say what it means.",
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
      description:
        "An `<svg>` icon, e.g. from `@solar-icons/solid-v2`, or an `<img>`, e.g. a logo, sized alike.",
    },
    {
      name: "tone",
      type: '"muted" | "subtle" | "accent" | "info" | "success" | "warning" | "danger"',
      description:
        "Its colour, as Text's tones, info, success and warning; without one, it's the colour of the text around it.",
    },
    { name: "class", type: "Class", description: "Recommended for position only." },
  ],
} satisfies Doc;
