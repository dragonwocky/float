import { ctrl, mod } from "@dragonwocky/float";

import type { Doc } from "../client/docs";

export default {
  group: "Utilities",
  description: "float's default shortcuts, the platform's modifiers, and a check for your own.",
  imports: 'import { ctrl, isShortcut, mod } from "@dragonwocky/float";',
  props: [
    {
      name: "mod",
      type: '"⌘" | "Ctrl"',
      description: "The platform's modifier: ⌘ on Apple devices, Ctrl elsewhere.",
    },
    {
      name: "ctrl",
      type: '"⌃" | "Ctrl"',
      description: "Control on any platform, for shortcuts whose ⌘ the browser takes.",
    },
    {
      name: "isShortcut",
      type: "(event: KeyboardEvent, key: string, modifiers?: { mod?, shift?, alt? }) => boolean",
      description:
        "Whether a key was pressed with exactly these modifiers, ignoring case. `mod` is ⌘ or Ctrl, either on any platform.",
    },
  ],
  shortcuts: [
    { keys: [mod, "K"], does: "Opens or closes the Palette." },
    { keys: [mod, "⇧", "L"], does: "Toggles light and dark, in the Shell." },
    { keys: [ctrl, "["], does: "Collapses or expands the Sidebar." },
    { keys: ["/"], does: "Focuses a Search, unless you're typing in a field." },
    { keys: ["Esc"], does: "Closes the Sidebar when it's open over the page." },
  ],
  dos: [
    "Show a shortcut with Kbd, one key each, using `mod` for ⌘ or Ctrl.",
    "Leave keys typed into fields alone, as Search does with /.",
  ],
  donts: ["Take a key float uses by default, or the browser does, e.g. ⌘ [ goes back."],
} satisfies Doc;
