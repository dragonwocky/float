import { Input, Stack } from "sparks";

export default function VerticalBelow() {
  return (
    // side by side, until the container it's in, e.g. a Page, hasn't room for both
    <Stack direction="horizontal" gap="related" align="start" verticalBelow="sm" class="*:grow">
      <Input label="First name" autocomplete="given-name" />
      <Input label="Last name" autocomplete="family-name" />
    </Stack>
  );
}
