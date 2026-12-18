import { Heading, KbdGroup, mod, Stack, Surface, Text } from "@dragonwocky/float";
import { For } from "solid-js";

const shortcuts = [
  { keys: [mod, "K"], does: "Open the command menu" },
  { keys: ["/"], does: "Search" },
  { keys: ["Esc"], does: "Close this" },
];

// open, as it's shown over the page
export default function Modal() {
  return (
    <Surface variant="overlay" pad="loose" class="w-96">
      <Stack gap="group">
        <Heading level={3}>Keyboard shortcuts</Heading>
        <For each={shortcuts}>
          {(shortcut) => (
            <Stack orientation="horizontal" justify="between" wrap={false}>
              <Text>{shortcut.does}</Text>
              <KbdGroup keys={shortcut.keys} />
            </Stack>
          )}
        </For>
      </Stack>
    </Surface>
  );
}
