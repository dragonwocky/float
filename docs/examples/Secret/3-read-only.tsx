import { Secret, Stack, Text } from "@dragonwocky/float";

export default function ReadOnly() {
  return (
    <Stack gap="related">
      <Text tone="muted">The value kept for this service, as it's recorded:</Text>
      <Stack gap="related" class="max-w-sm">
        <Secret label="Stripe key" hideLabel value="sk_live_4f8ad2c91b" />
        <Secret label="Session secret" hideLabel value="a8f1c0de9b7e4d2231f6" />
      </Stack>
    </Stack>
  );
}
