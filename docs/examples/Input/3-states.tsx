import Input from "sparks/Input";
import Stack from "sparks/Stack";

export default function States() {
  return (
    <Stack gap="group" class="max-w-sm">
      <Input label="Display name" hint="Shown on your comments." value="Ada" />
      <Input label="Email" type="email" value="ada@example.com" disabled />
    </Stack>
  );
}
