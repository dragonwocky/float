import type { Doc } from "../client/docs";

export default {
  group: "Status",
  description:
    "Draws the components put in it as their own skeleton, while what they'll show loads.",
  design: [
    "It's the real components with stand-in content, so it's the size of what replaces it.",
    "Their bones (text, icons, controls) pulse; everything else is hidden.",
    "In forced colours mode, bones are drawn in the system's grey.",
  ],
  props: [
    {
      name: "children",
      type: "JSX.Element",
      description:
        "The components the content will be in, with stand-in text about as long as what's expected.",
    },
    {
      name: "class",
      type: "Class",
      description: "Without children, sizes a plain block, for what isn't a component.",
    },
  ],
  semantics: [
    "Its contents are inert and hidden; it's announced once, as a `<progress>` named Loading.",
  ],
  dos: ["Use the same components the loaded content uses, e.g. a List of Rows."],
  donts: ["Don't size blocks by hand to match a component: put the component in."],
} satisfies Doc;
