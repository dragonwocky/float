import type { Doc } from "../src/docs";

export default {
  group: "Actions",
  description: "Who's signed in, for the Sidebar's footer.",
  props: [
    { name: "name", type: "string", description: "Their name." },
    { name: "email", type: "string", description: "Under it." },
    {
      name: "picture",
      type: "string",
      description: "Their picture's URL; their initial shows until it loads, or if it fails.",
    },
    {
      name: "href / onClick",
      type: "string / (event) => void",
      description: "Where pressing it goes, e.g. their account, or what it does, e.g. open a Menu.",
    },
    { name: "class", type: "Class", description: "For position." },
  ],
  accessibility: [
    "It's a link with an `href`, or a button, so it can show a tooltip with their name when the Sidebar is collapsed; without an `href` or `onClick` it does nothing when pressed.",
    "Its picture is decorative, as their name is beside it.",
  ],
} satisfies Doc;
