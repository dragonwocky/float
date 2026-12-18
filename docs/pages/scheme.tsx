import type { Doc } from "../client/docs";

export default {
  group: "Utilities",
  description:
    "The colour scheme, light or dark: the one chosen, kept between visits, or the device's, on system.",
  summary:
    "Use `getScheme()` and `setScheme()` to read or choose light, dark or system, e.g. from a settings page. Importing it applies the choice kept.",
  imports:
    'import { getScheme, keepScheme, scheme, setScheme, toggleScheme } from "@dragonwocky/float";',
  exports: [
    {
      name: "scheme",
      type: '() => "light" | "dark" | "system"',
      description: "The scheme chosen; system, the default, follows the device's.",
    },
    {
      name: "getScheme",
      type: '() => "light" | "dark"',
      description: "The scheme shown, which follows the device's on system.",
    },
    {
      name: "setScheme",
      type: '(to?: "light" | "dark" | "system") => void',
      description:
        "Chooses a scheme, kept in local storage as `fl-color-scheme`, or memory where that's blocked, unless `keepScheme` hands it to the app. Without one, applies the one kept.",
    },
    {
      name: "toggleScheme",
      type: "() => void",
      description:
        "Chooses the other of light and dark, from the one shown, even on system. The Sidebar has a select of all three.",
    },
    {
      name: "keepScheme",
      type: '(get: () => "light" | "dark" | "system" | undefined, set: (choice) => void) => void',
      description:
        "Keeps the choice in the app, e.g. with its other settings on its server, in place of local storage: `get` reads it, undefined for system, and `set` is given a new one, e.g. from the Sidebar's select. It's applied again as what `get` reads changes, e.g. once it's loaded. Call it once, as the app starts.",
    },
  ],
} satisfies Doc;
