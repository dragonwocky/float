import type { Doc } from "../client/docs";

export default {
  group: "Shell",
  description: "The app's frame, around the Sidebar and the Page, in the page's colours.",
  summary:
    "Use it once, as the app's root, around the Sidebar and the Page, and give the root element the window's height. It applies the colour scheme chosen, or the device's.",
} satisfies Doc;
