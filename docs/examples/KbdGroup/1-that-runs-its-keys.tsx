import { KbdGroup, mod, Stack, Text } from "@dragonwocky/float";

export default function ThatRunsItsKeys() {
  return (
    <Stack orientation="horizontal" gap="related">
      <Text>Find a page with</Text>
      <KbdGroup keys={[mod, "K"]} run />
    </Stack>
  );
}
