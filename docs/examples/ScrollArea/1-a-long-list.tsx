import { ScrollArea, Surface, Text } from "@dragonwocky/float";
import { For } from "solid-js";

const releases = Array.from({ length: 24 }, (_, i) => `v1.${24 - i}.0`);

export default function ALongList() {
  return (
    <Surface class="max-w-xs">
      <ScrollArea label="Releases" class="h-64">
        <ul class="p-4 space-y-3">
          <For each={releases}>
            {(release) => (
              <li>
                <Text>{release}</Text>
              </li>
            )}
          </For>
        </ul>
      </ScrollArea>
    </Surface>
  );
}
