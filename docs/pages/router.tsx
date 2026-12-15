import type { Doc } from "../client/docs";

export default {
  group: "Utilities",
  description:
    "The URL as a signal. Same-site links are routed without a reload; Route and Page are built on it.",
  summary:
    "Use `route()` to read the URL and `navigate()` to change it; Route and Page are built on it. Under Vite's `base`, write paths from the app's root: float adds the base to links, and takes it off `route()`.",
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
        "Goes to a URL, adding to history; the current one does nothing, a `#hash` on this page is scrolled to, even if it's the current one, and another site loads as a link would.",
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
} satisfies Doc;
