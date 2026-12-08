import type { Doc } from "../client/docs";

export default {
  group: "Actions",
  description: "A shortcut's keys, which run it when clicked.",
  design: ["Drawn as Kbds, which brighten on hover."],
  props: [
    { name: "keys", type: "string[]", description: 'As shown, e.g. `[mod, "K"]`.' },
    { name: "class", type: "Class", description: "For position." },
  ],
  semantics: ["A button, named by the keys it presses."],
  dos: ["Use it where a shortcut is mentioned, so it can be tried there."],
  donts: [
    "Don't use it for a key the browser handles itself, e.g. mod F: a click only reaches the page's own listeners.",
  ],
} satisfies Doc;
