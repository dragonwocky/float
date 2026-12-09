import { Code } from "@dragonwocky/float";

const previous = `services:
  web:
    image: caddy:2.7
    ports:
      - "80:80"
    restart: always`;

const compose = `services:
  web:
    image: caddy:2.8
    ports:
      - "80:80"
      - "443:443"
    restart: always`;

export default function ComparedWithTheLastVersion() {
  return <Code lang="yaml" filename="compose.yaml" code={compose} previous={previous} />;
}
