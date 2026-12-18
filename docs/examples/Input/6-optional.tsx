import { Input, Stack } from "@dragonwocky/float";

// marked where there are fewer of them than required fields; still checked once filled in
export default function Optional() {
  return (
    <Stack gap="group" class="max-w-sm">
      <Input label="Display name" value="Ada" hint="Shown on the sign-in page and in emails." />
      <Input
        label="Username"
        optional
        value="ada!"
        error="Only letters, numbers, dots and dashes."
      />
      <Input label="Website" type="url" optional placeholder="https://example.com" />
    </Stack>
  );
}
