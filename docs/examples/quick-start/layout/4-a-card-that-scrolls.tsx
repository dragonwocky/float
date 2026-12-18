import { Avatar, Badge, ScrollArea, Stack, Surface, Text } from "@dragonwocky/float";
import { For } from "solid-js";

const people = ["Ada Lovelace", "Grace Hopper", "Alan Turing", "Katherine Johnson"],
  what = [
    { did: "deployed web to production", tone: "success", status: "Live" },
    { did: "opened a pull request on api", tone: undefined, status: undefined },
    { did: "rolled back worker", tone: "warning", status: "Rolled back" },
    { did: "failed a build of web", tone: "danger", status: "Failed" },
  ] as const,
  // a day's worth, newest first
  feed = Array.from({ length: 16 }, (_, i) => ({
    who: people[i % people.length],
    ...what[(i * 3) % what.length],
    when: `${i * 25 + 2}m ago`,
  }));

// a card of its own height, whose feed scrolls inside it rather than growing the page
export default function ACardThatScrolls() {
  return (
    <Surface class="max-w-md">
      <ScrollArea label="Activity" class="h-80" content="p-4">
        <Stack gap="group">
          <For each={feed}>
            {(item) => (
              <Stack orientation="horizontal" wrap={false}>
                <Avatar name={item.who} size="large" />
                <Stack gap="related" class="grow">
                  <Text>
                    {item.who} {item.did}
                  </Text>
                  <Text size="small" tone="muted">
                    {item.when}
                  </Text>
                </Stack>
                {item.tone && <Badge tone={item.tone}>{item.status}</Badge>}
              </Stack>
            )}
          </For>
        </Stack>
      </ScrollArea>
    </Surface>
  );
}
