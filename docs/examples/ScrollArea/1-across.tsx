import { Badge, Heading, ScrollArea, Stack, Surface, Text } from "@dragonwocky/float";
import { For } from "solid-js";

const deploys = Array.from({ length: 8 }, (_, i) => ({
  version: `v2.${8 - i}.0`,
  branch: i % 3 ? "main" : "release",
  live: i === 0,
}));

// cards in a row that runs past the page's width, scrolled across with its bar always shown
export default function Across() {
  return (
    <ScrollArea label="Deploys" orientation="horizontal" show="always" content="pb-4">
      <Stack orientation="horizontal" align="stretch" wrap={false}>
        <For each={deploys}>
          {(deploy) => (
            <Surface pad="normal" class="w-48 shrink-0">
              <Stack gap="related" align="start">
                <Heading level={3}>{deploy.version}</Heading>
                <Text tone="muted">from {deploy.branch}</Text>
                {deploy.live && <Badge tone="success">Live</Badge>}
              </Stack>
            </Surface>
          )}
        </For>
      </Stack>
    </ScrollArea>
  );
}
