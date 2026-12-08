import { Code } from "@dragonwocky/sparks";

const compose = `services:
  web:
    image: caddy:2
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile`;

export default function WithAFilename() {
  return <Code lang="yaml" filename="compose.yaml" code={compose} />;
}
