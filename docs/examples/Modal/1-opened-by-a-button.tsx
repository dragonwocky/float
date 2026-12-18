import { Button, Heading, Kbd, Modal, mod, Stack, Text } from "@dragonwocky/float";
import { createSignal, For } from "solid-js";

const shortcuts = [
  { keys: [mod, "K"], does: "Open the command menu" },
  { keys: ["/"], does: "Search" },
  { keys: ["Esc"], does: "Close this" },
];

// as big as what's in it
export default function OpenedByAButton() {
  const [open, setOpen] = createSignal(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Keyboard shortcuts
      </Button>
      <Modal open={open()} label="Keyboard shortcuts" onClose={() => setOpen(false)} pad="loose">
        <Stack gap="group">
          <Heading level={2}>Keyboard shortcuts</Heading>
          <For each={shortcuts}>
            {(shortcut) => (
              <Stack orientation="horizontal" justify="between" gap="section" wrap={false}>
                <Text>{shortcut.does}</Text>
                <Stack orientation="horizontal" gap="related" wrap={false}>
                  <For each={shortcut.keys}>{(key) => <Kbd>{key}</Kbd>}</For>
                </Stack>
              </Stack>
            )}
          </For>
        </Stack>
      </Modal>
    </>
  );
}
