import type { Doc } from "../client/docs";

export default {
  description:
    "The theme, light or dark: the one chosen, kept between visits, or the device's, on system.",
  summary:
    "Use `getTheme()` and `setTheme()` to read or choose light, dark or system, e.g. from a settings page. Importing it applies the choice kept.",
  imports:
    'import { getTheme, keepTheme, theme, setTheme, toggleTheme } from "@dragonwocky/float";',
  exports: [
    {
      name: "theme",
      type: '() => "light" | "dark" | "system"',
      description: "The theme chosen; system, the default, follows the device's.",
    },
    {
      name: "getTheme",
      type: '() => "light" | "dark"',
      description: "The theme shown, which follows the device's on system.",
    },
    {
      name: "setTheme",
      type: '(to?: "light" | "dark" | "system") => void',
      description:
        "Chooses a theme, kept in local storage as `fl-theme`, or memory where that's blocked, unless `keepTheme` hands it to the app. Without one, applies the one kept.",
    },
    {
      name: "toggleTheme",
      type: "() => void",
      description:
        "Chooses the other of light and dark, from the one shown, even on system. The Sidebar has a select of all three.",
    },
    {
      name: "keepTheme",
      type: '(get: () => "light" | "dark" | "system" | undefined, set: (choice) => void) => void',
      description:
        "Keeps the choice in the app, e.g. with its other settings on its server, in place of local storage: `get` reads it, undefined for system, and `set` is given a new one, e.g. from the Sidebar's select. It's applied again as what `get` reads changes, e.g. once it's loaded. Call it once, as the app starts.",
    },
  ],
} satisfies Doc;
