import { Code, Comark, Viewer, View } from "@dragonwocky/float";

const readme = `# Caddy

Serves the app over **HTTPS**, with its certificates renewed for you.
`;

export default function AnythingElse() {
  return (
    <Viewer>
      <View name="Preview">
        <Comark value={readme} />
      </View>
      <Code name="readme.md" lang="md" value={readme} />
    </Viewer>
  );
}
