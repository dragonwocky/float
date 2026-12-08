import type { Doc } from "../client/docs";

export default {
  group: "Utilities",
  description:
    "The URL as a signal. Same-site links are routed without a reload; Route and Page are built on it.",
  imports: 'import { navigate, redirect, route, relative } from "@dragonwocky/float";',
  props: [
    {
      name: "route",
      type: "() => URL",
      description:
        "The current URL, without Vite's `base`, which changes as the page is navigated.",
    },
    {
      name: "navigate",
      type: "(href: string) => void",
      description:
        "Goes to a URL, adding to history; the current one does nothing, and another site loads as a link would.",
    },
    {
      name: "relative",
      type: "(href: string) => string",
      description:
        "A path in the app, e.g. `/theming`, with Vite's `base`, for your own `<a>`s and files; other URLs are unchanged. float's links add it themselves.",
    },
    {
      name: "redirect",
      type: "(href: string) => void",
      description: "Goes to a URL in place of the current one, e.g. after a form is sent.",
    },
    {
      name: "navigated",
      type: "() => boolean",
      description: "Whether the page has been navigated since it loaded, e.g. to move focus.",
    },
  ],
  semantics: [
    "Under Vite's `base`, paths are still written from the app's root: float adds the base to links, and takes it off `route()`.",
    "Clicks with a modifier, a `target`, `download`, or a #hash on the same page are left to the browser.",
  ],
  dos: ["Use `<a href>`s, through Link, Button and Row, and `navigate` only after an action."],
} satisfies Doc;
