import { Secret, Stack } from "@dragonwocky/float";

// recorded keys, each beside its name, to reveal and copy
export default function ApiKeys() {
  return (
    <Stack gap="group" class="max-w-md text-sm">
      <Stack orientation="horizontal" justify="between">
        <span class="font-medium">Stripe key</span>
        <Secret label="Stripe key" value="sk_live_4f8ad2c91b" />
      </Stack>
      <Stack orientation="horizontal" justify="between">
        <span class="font-medium">Session secret</span>
        <Secret label="Session secret" value="a8f1c0de9b7e4d2231f6" />
      </Stack>
    </Stack>
  );
}
