import type { Doc } from "../src/docs";

export default {
  group: "Actions",
  description:
    "Who's signed in, as their Avatar, name and email, e.g. in the Sidebar's footer, or as a Menu's trigger.",
  enforces: [
    "In the Sidebar's footer, it lines up with its links, and collapsed to a rail, only its Avatar shows, with their name in a tooltip.",
  ],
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
    "It's a link with an `href`, or a button with an `onClick`, named by their name. Without either it's text, except on a collapsed Sidebar's rail, where it's a button so it can show its tooltip.",
    "Its picture is decorative, as their name is beside it.",
  ],
} satisfies Doc;
