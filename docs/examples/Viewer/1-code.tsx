import { Code, Viewer } from "@dragonwocky/float";
import { BoxIcon } from "@solar-icons/solid-v2/bold/box";
import { ServerIcon } from "@solar-icons/solid-v2/bold/server";

const compose = `services:
  web:
    image: caddy:2
    ports:
      - "80:80"
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile`,
  caddyfile = `example.com {
  reverse_proxy app:3000
}`;

export default function ViewingCode() {
  return (
    <Viewer>
      <Code name="compose.yaml" icon={<BoxIcon />} lang="yaml" value={compose} />
      <Code name="Caddyfile" icon={<ServerIcon />} value={caddyfile} />
    </Viewer>
  );
}
