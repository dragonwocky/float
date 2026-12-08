import type { Doc } from "../client/docs";

export default {
  group: "Utilities",
  description:
    "The colour scheme, light or dark: the one chosen, kept between visits, or the device's.",
  imports: 'import { scheme, setScheme, toggleScheme } from "@dragonwocky/sparks";',
  props: [
    {
      name: "scheme",
      type: '() => "light" | "dark"',
      description: "The scheme shown, which follows the device's until one is chosen.",
    },
    {
      name: "setScheme",
      type: '(to?: "light" | "dark") => void',
      description: "Chooses a scheme, kept in local storage, or memory where that's blocked.",
    },
    {
      name: "toggleScheme",
      type: "() => void",
      description: "Chooses the other scheme. The Sidebar's button and mod ⇧ L do this.",
    },
  ],
  design: [
    "The device's scheme is the stylesheet's, so the page is right before any script runs.",
    "A choice is a `light` or `dark` class on the root, which Tailwind's `dark:` follows.",
  ],
} satisfies Doc;
