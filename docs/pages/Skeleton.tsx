import type { Doc } from "../client/docs";

export default {
  group: "Progress",
  description:
    "Draws the components put in it as their own skeleton, while what they'll show loads.",
  summary:
    "Use it while content loads: put the components that will show it inside, with stand-in content, and it draws them as their own skeleton, the size of what replaces it.",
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
} satisfies Doc;
