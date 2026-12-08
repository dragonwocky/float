import type { Doc } from "../client/docs";

export default {
  group: "Navigation",
  description: "Shows its content when the URL matches its pattern.",
  imports: 'import { Route, Parameters, navigate } from "@dragonwocky/sparks";',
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
  semantics: [
    "Links stay `<a href>`s: same-site clicks are routed without a reload, and still open in new tabs.",
  ],
} satisfies Doc;
