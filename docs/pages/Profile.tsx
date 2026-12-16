import type { Doc } from "../client/docs";

export default {
  group: "Actions",
  description: "Who's signed in, as their Avatar, name and email, e.g. in the Sidebar's footer.",
  summary:
    "Use it in the Sidebar's footer for who's signed in. It does nothing itself: put it in a Button to go to their account, or in a Menu's trigger Button for their account's actions, e.g. settings and signing out. In a collapsed Sidebar only their Avatar shows.",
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
} satisfies Doc;
