import { Dot, Stack, Text } from "@dragonwocky/float";

export default function Labelled() {
  return (
    <Stack orientation="horizontal" gap="related">
      <Dot tone="success" label="Online" />
      <Text>Ada Lovelace</Text>
    </Stack>
  );
}
