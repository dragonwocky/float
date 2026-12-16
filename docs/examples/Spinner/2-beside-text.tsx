import { Spinner, Stack, Text } from "@dragonwocky/float";

// the text says what's loading, so the spinner's label is empty; it takes the text's size
export default function BesideText() {
  return (
    <Stack gap="related">
      <Text>
        <Spinner label="" /> Syncing 3 files
      </Text>
      <Text size="small" tone="muted">
        <Spinner label="" /> Checking for updates
      </Text>
    </Stack>
  );
}
