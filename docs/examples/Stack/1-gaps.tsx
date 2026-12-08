import { Button, Heading, Stack, Text } from "@dragonwocky/sparks";

export default function Gaps() {
  return (
    <Stack gap="group">
      <Stack gap="related">
        <Heading level={3}>Notifications</Heading>
        <Text tone="muted">Sent when someone mentions you.</Text>
      </Stack>
      <Stack direction="horizontal" gap="related" justify="end">
        <Button accent>Save</Button>
        <Button>Cancel</Button>
      </Stack>
    </Stack>
  );
}
