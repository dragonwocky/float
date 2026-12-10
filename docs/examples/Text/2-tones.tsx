import { Stack, Text } from "@dragonwocky/float";

export default function Tones() {
  return (
    <Stack gap="related">
      <Text>Default</Text>
      <Text tone="muted">Muted</Text>
      <Text tone="subtle">Subtle</Text>
      <Text tone="accent">Accent</Text>
      <Text tone="info">Info</Text>
      <Text tone="success">Success</Text>
      <Text tone="warning">Warning</Text>
      <Text tone="danger">Danger</Text>
    </Stack>
  );
}
