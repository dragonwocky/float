import { ctrl, mod } from "@dragonwocky/float";

import type { Doc } from "../client/docs";

export default {
  group: "Utilities",
  description: "The default shortcuts, the platform's modifiers, and a check for your own.",
  summary:
    "Use it to add shortcuts of your own without clashing with float's. Show each with Kbd, using `mod` for ⌘ or Ctrl, and leave keys typed into fields alone, as Search does with /.",
  imports: 'import { ctrl, isShortcut, mod } from "@dragonwocky/float";',
  exports: [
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
    {
      keys: [mod, "K"],
      does: "Opens or closes the app's search, a Modal given it as its `shortcut`, e.g. this site's.",
    },
    { keys: [mod, "⇧", "L"], does: "Toggles light and dark, in the Shell." },
    { keys: [ctrl, "["], does: "Collapses or expands the Sidebar." },
    { keys: ["/"], does: "Focuses a Search, unless you're typing in a field." },
    { keys: ["Esc"], does: "Closes the Sidebar when it's open over the page." },
  ],
} satisfies Doc;
