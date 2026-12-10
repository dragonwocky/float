import type { Doc } from "../client/docs";

export default {
  group: "Actions",
  description:
    "Who's signed in, as their Avatar, name and email, e.g. in the Sidebar's footer, opening a menu of their account's actions.",
  design: [
    "In the Sidebar's footer, it lines up with its links; on the collapsed rail only its Avatar shows, with their name in a tooltip.",
  ],
  props: [
    { name: "name", type: "string", description: "Their name." },
    { name: "email", type: "string", description: "Under it." },
    {
      name: "picture",
      type: "string",
      description: "Their picture's URL; their initial shows until it loads, or if it fails.",
    },
    { name: "href", type: "string", description: "Where pressing it goes, e.g. their account." },
    {
      name: "target",
      type: '"_blank"',
      description: "With an `href`, opens it in a new tab, e.g. another app's page.",
    },
    {
      name: "onClick",
      type: "(event) => void",
      description: "What pressing it does. Without an `href`.",
    },
    {
      name: "items",
      type: "MenuItem[]",
      description:
        "A menu it opens, as a Menu's `items`, e.g. to edit their profile or sign out. Without an `href` or `onClick`.",
    },
    { name: "class", type: "Class", description: "For position." },
  ],
  semantics: [
    "A link with an `href`, or a button with an `onClick`, named by their name; without either it's text.",
    "With `items`, it's a Menu's button: it says it opens a menu, and its keys are a Menu's.",
  ],
} satisfies Doc;
