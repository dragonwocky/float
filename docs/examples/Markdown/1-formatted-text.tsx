import { Markdown } from "@dragonwocky/float";

const article = `## Release notes

Deploys are **twice as fast**, and \`pnpm\` is now the default. See the [changelog](/) for more.

- Builds are cached between branches
- Logs stream as they're written

> [!WARNING]
> Node 20 is no longer supported.

| Plan | Builds a month |
| :--- | -------------: |
| Free |            500 |
| Team |         10,000 |

\`\`\`ts
export default { cache: true };
\`\`\`
`;

export default function FormattedText() {
  return <Markdown value={article} />;
}
