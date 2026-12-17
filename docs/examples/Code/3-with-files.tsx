import { Code } from "@dragonwocky/float";
import { BoxIcon } from "@solar-icons/solid-v2/bold/box";
import { ServerIcon } from "@solar-icons/solid-v2/bold/server";
import { createSignal } from "solid-js";

const files: Record<string, string> = {
  "compose.yaml": `services:
  web:
    image: caddy:2
    ports:
      - "80:80"
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile`,
  Caddyfile: `example.com {
  reverse_proxy app:3000
}`,
};

export default function WithFiles() {
  const [filename, setFilename] = createSignal("compose.yaml");
  return (
    <Code
      files={[
        { name: "compose.yaml", icon: <BoxIcon /> },
        { name: "Caddyfile", icon: <ServerIcon /> },
      ]}
      filename={filename()}
      setFilename={setFilename}
      lang={filename() === "Caddyfile" ? undefined : "yaml"}
      value={files[filename()]}
    />
  );
}
