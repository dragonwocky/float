import type { Doc } from "../client/docs";

export default {
  group: "Images",
  description: "Who's signed in, as their Avatar, name and email, e.g. in the Sidebar's footer.",
  summary:
    "Use it in the Sidebar's footer for who's signed in. It does nothing itself: put it in a Button to go to their account, or in a Menu's trigger Button for their account's actions, e.g. settings and signing out. In a collapsed Sidebar only their Avatar shows.",
} satisfies Doc;
