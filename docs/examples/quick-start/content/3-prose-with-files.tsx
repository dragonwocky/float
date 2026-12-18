import {
  Bulleted,
  Code,
  Frame,
  Heading,
  KbdGroup,
  Link,
  Markdown,
  mod,
  Notice,
  Numbered,
  Separator,
  Stack,
  Text,
  View,
} from "@dragonwocky/float";

const caddyfile = `example.com {
  reverse_proxy web:3000
}`,
  compose = `services:
  caddy:
    image: caddy:2
    ports:
      - "80:80"
      - "443:443"`,
  readme = `Caddy serves the app over **HTTPS**, and renews its certificates for you.`;

// a page of prose: headings in a Stack with what they introduce, lists that space themselves,
// files in a Frame, read as their text or drawn, and an aside in a Notice
export default function ProseWithFiles() {
  return (
    <Stack gap="section" class="max-w-2xl">
      <Stack>
        <Heading level={2}>Serving your app over HTTPS</Heading>
        <Text tone="muted">About five minutes, with a domain that points at your server.</Text>
      </Stack>
      <div>
        <Text>Caddy gets a certificate for each site it serves, and renews it. You need:</Text>
        <Bulleted>
          {[
            "A server with ports 80 and 443 open.",
            <>
              A domain whose <code>A</code> record points at it.
            </>,
          ]}
        </Bulleted>
      </div>
      <Stack gap="group">
        <Heading level={3}>Set it up</Heading>
        <div>
          <Text>From your app's folder:</Text>
          <Numbered>
            {[
              "Add the two files below, with your domain in the Caddyfile.",
              <>
                Run <code>docker compose up -d</code>.
              </>,
              "Open your domain: it's served over HTTPS within a minute.",
            ]}
          </Numbered>
        </div>
        <Frame>
          <Code name="Caddyfile" value={caddyfile} />
          <Code name="compose.yaml" lang="yaml" value={compose} />
          <View name="Preview">
            <Markdown value={readme} />
          </View>
        </Frame>
      </Stack>
      <Notice title="Behind a CDN?">
        Turn its proxy off until the first certificate's issued: see{" "}
        <Link href="#">certificates</Link>.
      </Notice>
      <Separator />
      <Stack orientation="horizontal" gap="related">
        <Text size="small" tone="muted">
          Search the docs with
        </Text>
        <KbdGroup keys={[mod, "K"]} run />
        <Text size="small" tone="muted">
          and close it with <KbdGroup keys={["Esc"]} />.
        </Text>
      </Stack>
    </Stack>
  );
}
