import { Input, Stack } from "@dragonwocky/float";

export default function Breakpoint() {
  return (
    // side by side, until the container it's in, e.g. a Page, hasn't room for both
    <Stack orientation="horizontal" gap="related" align="start" breakpoint="sm">
      <Input label="First name" autocomplete="given-name" />
      <Input label="Last name" autocomplete="family-name" />
    </Stack>
  );
}
