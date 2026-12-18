import { Markdown } from "@dragonwocky/float";

const text = `## Release notes

Deploys are **twice as fast**, and \`pnpm\` is now the default.

- Builds are cached between branches
- Logs stream as they're written
`;

// short, so it reads at a card's size
export default function Preview() {
  return (
    <div class="w-96">
      <Markdown value={text} />
    </div>
  );
}
