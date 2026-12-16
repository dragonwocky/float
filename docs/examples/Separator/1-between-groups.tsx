import { Separator, Stack, Text } from "@dragonwocky/float";

export default function BetweenGroups() {
  return (
    <Stack gap="group" class="max-w-sm">
      <Text>Signed in as Ada Lovelace.</Text>
      <Separator />
      <Text tone="muted">Last signed in yesterday, in Firefox on a Mac.</Text>
    </Stack>
  );
}
