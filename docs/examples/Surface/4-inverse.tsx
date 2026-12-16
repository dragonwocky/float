import { Button, Heading, Stack, Surface, Text } from "@dragonwocky/float";

export default function Inverse() {
  return (
    <Surface variant="inverse" pad="normal" class="max-w-sm">
      <Stack>
        <Heading level={3}>Storage almost full</Heading>
        <Text tone="muted">2.4 GB of 10 GB used.</Text>
        <Button variant="accent">Upgrade</Button>
      </Stack>
    </Surface>
  );
}
