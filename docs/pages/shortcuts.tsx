import type { Doc } from "../client/docs";

export default {
  group: "Utilities",
  description: "The platform's modifier, and a check for shortcuts of your own.",
  imports: 'import { isShortcut, mod } from "@dragonwocky/sparks";',
  props: [
    {
      name: "mod",
      type: '"⌘" | "Ctrl"',
      description: "The platform's modifier: ⌘ on Apple devices, Ctrl elsewhere.",
    },
    {
      name: "isShortcut",
      type: "(event: KeyboardEvent, key: string, modifiers?: { mod?, shift?, alt? }) => boolean",
      description:
        "Whether a key was pressed with exactly these modifiers, ignoring case. `mod` is ⌘ or Ctrl, either on any platform.",
    },
  ],
  dos: [
    "Show a shortcut with Kbd, one key each, using `mod` for ⌘ or Ctrl.",
    "Leave keys typed into fields alone, as Search does with /.",
  ],
  donts: [
    "Take a key the browser or sparks already uses: mod [ goes back, and Commands, Shell and the Sidebar take mod K, mod ⇧ L and ⌃ [.",
  ],
} satisfies Doc;
