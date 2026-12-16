import type { Doc } from "../client/docs";

export default {
  group: "Actions",
  description:
    "Who's signed in, as their Avatar, name and email, e.g. in the Sidebar's footer, opening a menu of their account's actions.",
  summary:
    "Use it in the Sidebar's footer for who's signed in. Give it children, as a Menu's, to open a menu of their account's actions, e.g. settings and signing out.",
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
      name: "children",
      type: "JSX.Element",
      description:
        "A menu it opens, of a Menu's children, e.g. to edit their profile or sign out. Without an `href` or `onClick`.",
    },
    { name: "class", type: "Class", description: "For position." },
  ],
} satisfies Doc;
