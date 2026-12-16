import type { Doc } from "../client/docs";

export default {
  group: "Typography",
  description: "A shortcut's keys, side by side, as Kbds.",
  summary:
    "Use it to show a shortcut that isn't on a Button or in a Palette, which show theirs, e.g. in text or a table of keys. Use Shortcut where pressing them should run it, for those without a keyboard.",
  props: [
    {
      name: "keys",
      type: "string[]",
      description: 'Each key, as Kbd writes it, e.g. `[mod, "K"]`.',
    },
    { name: "class", type: "Class", description: "For position." },
  ],
} satisfies Doc;
