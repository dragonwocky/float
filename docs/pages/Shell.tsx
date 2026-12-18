import type { Doc } from "../client/docs";

export default {
  group: "Shell",
  description: "The app's frame, around the Sidebar and the Page, in the page's colours.",
  summary:
    "Use it once, as the app's root, around the Sidebar and the Page, and give the root element the window's height. It applies the colour scheme chosen, or the device's.",
  props: [
    {
      name: "children",
      type: "JSX.Element",
      description:
        "The Sidebar, then the Page, with anything rendered once, e.g. the Toaster and the app's search, a Modal.",
    },
    { name: "class", type: "Class", description: "For size and position." },
  ],
} satisfies Doc;
