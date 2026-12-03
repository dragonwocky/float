import type { Doc } from "../src/docs";

export default {
  group: "Navigation",
  description: "Who's signed in, for the Sidebar's footer.",
  props: [
    { name: "name", type: "string", description: "Their name." },
    { name: "email", type: "string", description: "Under it." },
    {
      name: "picture",
      type: "string",
      description: "Their picture's URL; their initial shows until it loads, or if it fails.",
    },
    { name: "class", type: "Class", description: "For position." },
  ],
  accessibility: [
    "It's a button, so it can show a tooltip with their name when the Sidebar is collapsed; it does nothing when pressed.",
    "Its picture is decorative, as their name is beside it.",
  ],
} satisfies Doc;
