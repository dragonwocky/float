import { Input, Stack } from "@dragonwocky/sparks";

export default function States() {
  return (
    <Stack gap="group" class="max-w-sm">
      <Input label="Display name" hint="Shown on your comments." value="Ada" />
      <Input label="Username" value="ada" error="That username is taken." />
      <Input label="Email" type="email" value="ada@example.com" disabled />
    </Stack>
  );
}
