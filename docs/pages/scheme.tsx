import type { Doc } from "../client/docs";

export default {
  group: "Utilities",
  description:
    "The colour scheme, light or dark: the one chosen, kept between visits, or the device's, on system.",
  summary:
    "Use `getScheme()` and `setScheme()` to read or choose light, dark or system, e.g. from a settings page. Importing it applies the choice kept.",
  imports: 'import { getScheme, scheme, setScheme, toggleScheme } from "@dragonwocky/float";',
  props: [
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
        "Chooses a scheme, kept in local storage as `fl-color-scheme`, or memory where that's blocked. Without one, applies the one kept.",
    },
    {
      name: "toggleScheme",
      type: "() => void",
      description:
        "Chooses the other of light and dark, from the one shown, even on system. The Sidebar has a select of all three.",
    },
  ],
} satisfies Doc;
