import { Code, Comark, Viewer, ViewerTab } from "@dragonwocky/float";

const readme = `# Caddy

Serves the app over **HTTPS**, with its certificates renewed for you.
`;

export default function AnythingElse() {
  return (
    <Viewer>
      <ViewerTab name="Preview">
        <Comark value={readme} />
      </ViewerTab>
      <Code name="readme.md" lang="md" value={readme} />
    </Viewer>
  );
}
