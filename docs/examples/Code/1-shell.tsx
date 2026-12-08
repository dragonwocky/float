import { Code } from "@dragonwocky/sparks";

export default function Shell() {
  return (
    <Code lang="sh" code={"pnpm add github:dragonwocky/sparks#semver:^1.0.0"} lineNumbers={false} />
  );
}
