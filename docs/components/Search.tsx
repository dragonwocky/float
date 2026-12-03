import type { Doc } from "../src/docs";

export default {
  group: "Forms",
  description: "A search field, focused by pressing /.",
  enforces: ["It's an Input, so it follows Input's rules."],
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
  accessibility: [
    "It's in a `<search>` landmark, so screen reader users can jump to it.",
    "Its label is hidden, but read. Its / shortcut is announced with `aria-keyshortcuts`.",
    "/ doesn't take focus from another field being typed in.",
  ],
} satisfies Doc;
