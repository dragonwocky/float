import Input from "sparks/Input";
import Stack from "sparks/Stack";

export default function VerticalBelow() {
  return (
    // side by side, until there isn't room for both
    <div class="@container">
      <Stack direction="horizontal" gap="related" align="start" verticalBelow="sm" class="*:grow">
        <Input label="First name" autocomplete="given-name" />
        <Input label="Last name" autocomplete="family-name" />
      </Stack>
    </div>
  );
}
