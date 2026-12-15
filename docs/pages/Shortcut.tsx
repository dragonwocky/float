import type { Doc } from "../client/docs";

export default {
  group: "Actions",
  description: "A shortcut's keys, which run it when clicked.",
  summary:
    "Use it where a shortcut is mentioned, e.g. in help text, so it can be tried with a click. Don't use it for a key the browser handles itself, e.g. mod F: a click only reaches the page's own listeners.",
  props: [
    { name: "keys", type: "string[]", description: 'As shown, e.g. `[mod, "K"]`.' },
    { name: "class", type: "Class", description: "For position." },
  ],
} satisfies Doc;
