import { Button, Heading, Stack, Text } from "@dragonwocky/float";

// the gap says how related things are: a heading with its text, then its actions
export default function AStack() {
  return (
    <Stack gap="group">
      <Stack gap="related">
        <Heading level={3}>Notifications</Heading>
        <Text tone="muted">Sent when someone mentions you.</Text>
      </Stack>
      <Stack orientation="horizontal" gap="related">
        <Button variant="accent">Save</Button>
        <Button>Cancel</Button>
      </Stack>
    </Stack>
  );
}
