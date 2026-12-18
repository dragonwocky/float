import { Code, Frame, Markdown, View } from "@dragonwocky/float";

const readme = `# Caddy

Serves the app over **HTTPS**, with its certificates renewed for you.
`;

export default function AnythingElse() {
  return (
    <Frame>
      <View name="Preview">
        <Markdown value={readme} />
      </View>
      <Code name="readme.md" lang="md" value={readme} />
    </Frame>
  );
}
