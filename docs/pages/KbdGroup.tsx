import type { Doc } from "../client/docs";

export default {
  description: "A shortcut's keys, side by side, as Kbds.",
  summary:
    "Use it to show a shortcut that isn't on a Button or in a Palette, which show theirs, e.g. in text or a table of keys. Give it `run` where clicking should run the shortcut, for those without a keyboard; not for a key the browser handles itself, e.g. mod F, as a click only reaches the page's own listeners.",
} satisfies Doc;
