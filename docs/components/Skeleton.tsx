import type { Doc } from "../src/docs";

export default {
  group: "Status",
  description:
    "Draws the components put in it as their own skeleton, while what they'll show loads.",
  enforces: [
    "A skeleton is the real components with stand-in content, so it's always the size of what replaces it and the page doesn't shift.",
    "Components mark their bones (text, icons, controls, badges and tabs), which are drawn as pulsing shapes; everything else in it is hidden.",
    "Without motion when reduced motion is preferred.",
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
  accessibility: [
    "Its contents are inert and hidden from screen readers, so nothing in it can be focused or read.",
    "It's announced once, as a native `<progress>` named Loading.",
    "In forced colours mode its bones are drawn in the system's grey, so they still show.",
  ],
  dos: ["Use the same components the loaded content uses, e.g. a List of Rows."],
  donts: ["Don't size blocks by hand to match a component: put the component in."],
} satisfies Doc;
