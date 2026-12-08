import type { Doc } from "../client/docs";

export default {
  group: "Utilities",
  description:
    "The URL as a signal. Same-site links are routed without a reload; Route and Page are built on it.",
  imports: 'import { navigate, redirect, route } from "@dragonwocky/float";',
  props: [
    {
      name: "route",
      type: "() => URL",
      description: "The current URL, which changes as the page is navigated.",
    },
    {
      name: "navigate",
      type: "(href: string) => void",
      description:
        "Goes to a URL, adding to history; the current one does nothing, and another site loads as a link would.",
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
    "Clicks with a modifier, a `target`, `download`, or a #hash on the same page are left to the browser.",
  ],
  dos: ["Use `<a href>`s, through Link, Button and Row, and `navigate` only after an action."],
} satisfies Doc;
