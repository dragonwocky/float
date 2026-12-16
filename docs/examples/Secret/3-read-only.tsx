import { Secret, Stack } from "@dragonwocky/float";

// without setValue, they're shown as recorded, to reveal and copy
export default function ReadOnly() {
  return (
    <Stack gap="group" class="max-w-sm">
      <Secret label="Stripe key" value="sk_live_4f8ad2c91b" />
      <Secret label="Session secret" value="a8f1c0de9b7e4d2231f6" />
    </Stack>
  );
}
