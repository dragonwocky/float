import type { Doc } from "../client/docs";

export default {
  group: "Navigation",
  description: "Shows its content when the URL matches its pattern.",
  summary:
    "Use it inside the Page to show content for a URL pattern. Links stay plain `<a href>`s, routed without a reload.",
  imports: 'import { Route, Parameters, navigate } from "@dragonwocky/float";',
  props: [
    {
      name: "pattern",
      type: 'URLPatternInput | "*"',
      description: 'e.g. `{ pathname: "/projects/:id" }`; `*` matches when no other route does.',
    },
    {
      name: "children",
      type: "JSX.Element",
      description: "The page. `useContext(Parameters)` reads the pattern's groups.",
    },
  ],
} satisfies Doc;
