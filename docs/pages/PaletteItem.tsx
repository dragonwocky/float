import type { Doc } from "../client/docs";

export default {
  description: "Something a Palette finds: a page to go to, or a command to run.",
  summary:
    "Return them from a Palette's `search`, ranked for what's typed, e.g. with psyche's `rank`. Give each an `href` or a `run`.",
  imports: 'import type { PaletteItem } from "@dragonwocky/float";',
} satisfies Doc;
