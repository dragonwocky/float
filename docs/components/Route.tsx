import type { Doc } from "../src/docs";

export default {
  group: "Navigation",
  description: "Shows its content when the URL matches its pattern.",
  imports:
    'import Route, { Parameters } from "sparks/Route";\nimport { navigate } from "sparks/router";',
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
  accessibility: [
    "Links stay `<a href>`s: clicks on same-site links are routed without a reload, so they still open in new tabs.",
  ],
} satisfies Doc;
