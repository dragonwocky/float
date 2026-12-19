import type { Doc } from "../client/docs";

export default {
  description:
    "The URL as a signal. Same-site links are routed without a reload; Route and Page are built on it.",
  summary:
    "Use `route()` to read the URL and `navigate()` to change it; Route and Page are built on them.\n\nPages go by the path, and Sections by the `#hash`. What's chosen within a page, e.g. a tab, goes in a query parameter of its own, with `param` and `setParam`, so several sit side by side.\n\nUnder Vite's `base`, write paths from the app's root: float adds the base to links and takes it off `route()`.",
  imports:
    'import { beforeNavigate, navigate, param, redirect, route, relative, setParam } from "@dragonwocky/float";',
  exports: [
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
      name: "beforeNavigate",
      type: "(message: string) => () => void",
      description:
        "Asks before the page is left, e.g. while it has unsaved changes, until the function it returns is called. Links, `navigate` and Back ask with `message`; closing or reloading the page asks in the browser's own words. `redirect` doesn't ask, so use it once the page is gone, e.g. deleted.",
    },
    {
      name: "param",
      type: "(name: string) => string | undefined",
      description: "A query parameter of the current URL, e.g. the tab open in a Tabs.",
    },
    {
      name: "setParam",
      type: "(name: string, value: string | undefined) => void",
      description:
        "Sets a query parameter, or removes it given undefined, in place of the current entry: it's not a navigation, so Back leaves the page, and its scroll, and a Route's data, are left alone.",
    },
    {
      name: "navigated",
      type: "() => boolean",
      description: "Whether the page has been navigated since it loaded, e.g. to move focus.",
    },
  ],
} satisfies Doc;
