import type { Doc } from "../client/docs";

export default {
  group: "Forms",
  description: "A search field, focused by pressing /.",
  props: [
    {
      name: "label",
      type: "string",
      description: 'What\'s searched, e.g. "Search projects", read by screen readers.',
    },
    { name: "value", type: "string", description: "What's typed." },
    {
      name: "setValue",
      type: "(value: string) => void",
      description: "Called as it's typed into, to filter as you go.",
    },
    { name: "placeholder", type: "string", description: "Shown when it's empty." },
    { name: "class", type: "Class", description: "On the `<input>`." },
  ],
  semantics: [
    "In a `<search>` landmark, with a hidden label.",
    "/ focuses it, announced with `aria-keyshortcuts`, unless another field is being typed in.",
  ],
} satisfies Doc;
