import { Secret, Stack, Text } from "@dragonwocky/float";

// recorded keys, each beside its name, to reveal and copy
export default function Several() {
  return (
    <Stack gap="group" class="max-w-md">
      <Stack orientation="horizontal" justify="between">
        <Text>Stripe key</Text>
        <Secret label="Stripe key" value="sk_live_4f8ad2c91b" />
      </Stack>
      <Stack orientation="horizontal" justify="between">
        <Text>Session secret</Text>
        <Secret label="Session secret" value="a8f1c0de9b7e4d2231f6" />
      </Stack>
    </Stack>
  );
}
