import type { Doc } from "../client/docs";

export default {
  group: "Utilities",
  description:
    "The colour scheme, light or dark: the one chosen, kept between visits, or the device's, on system.",
  imports: 'import { scheme, schemeChoice, setScheme, toggleScheme } from "@dragonwocky/sparks";',
  props: [
    {
      name: "scheme",
      type: '() => "light" | "dark"',
      description: "The scheme shown, which follows the device's on system.",
    },
    {
      name: "schemeChoice",
      type: '() => "light" | "dark" | "system"',
      description: "The scheme chosen; system, the default, follows the device's.",
    },
    {
      name: "setScheme",
      type: '(to?: "light" | "dark" | "system") => void',
      description: "Chooses a scheme, kept in local storage, or memory where that's blocked.",
    },
    {
      name: "toggleScheme",
      type: "() => void",
      description:
        "Chooses the other of light and dark, from the one shown, even on system. mod ⇧ L does this, and the Sidebar has a select of all three.",
    },
  ],
  design: [
    "The device's scheme is the stylesheet's, so the page is right before any script runs.",
    "Light or dark is a class on the root, which Tailwind's `dark:` follows; system is neither.",
  ],
} satisfies Doc;
