import { Shortcut, mod, Stack, Text } from "@dragonwocky/float";

export default function RunAShortcut() {
  return (
    <Stack orientation="horizontal" gap="related">
      <Text>Find a page with</Text>
      <Shortcut keys={[mod, "K"]} />
    </Stack>
  );
}
