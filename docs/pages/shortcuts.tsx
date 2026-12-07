import type { Doc } from "../client/docs";

export default {
  group: "Utilities",
  description: "The keys sparks listens for, and a check for your own.",
  imports: 'import { isShortcut, mod, shortcuts } from "sparks";',
  props: [
    {
      name: "mod",
      type: '"⌘" | "Ctrl"',
      description: "The platform's modifier: ⌘ on Apple devices, Ctrl elsewhere.",
    },
    {
      name: "shortcuts",
      type: "Record<string, { keys: string[]; aria: string }>",
      description:
        "Those sparks handles: `commands` (mod K) opens Commands, `theme` (mod ⇧ L) toggles the scheme and `sidebar` (⌃ [) toggles the Sidebar. `keys` are for Kbd and a Command's `shortcut`, `aria` for `aria-keyshortcuts`.",
    },
    {
      name: "isShortcut",
      type: "(event: KeyboardEvent, key: string, modifiers?: { mod?, shift?, alt? }) => boolean",
      description:
        "Whether a key was pressed with exactly these modifiers, ignoring case. `mod` is ⌘ or Ctrl, either on any platform.",
    },
  ],
  dos: [
    "Show a shortcut with Kbd, one key each, from `shortcuts` or `mod`.",
    "Leave keys typed into fields alone, as Search does with /.",
  ],
  donts: ["Take a key the browser or sparks already uses, e.g. mod [ goes back."],
} satisfies Doc;
