import type { Doc } from "../client/docs";

export default {
  group: "Progress",
  description:
    "Draws the components put in it as their own skeleton, while what they'll show loads.",
  summary:
    "Use it while content loads: put the components that will show it inside, with stand-in content, and it draws them as their own skeleton, the size of what replaces it.",
} satisfies Doc;
