import Input from "sparks/Input";
import Stack from "sparks/Stack";

export default function PrefixAndSuffix() {
  return (
    <Stack gap="group" class="max-w-sm">
      <Input label="Price (AUD)" type="number" min="0" step="0.01" prefix="$" placeholder="0.00" />
      <Input label="Discount" type="number" min="0" max="100" suffix="%" placeholder="0" />
      <Input label="Domain" prefix="https://" suffix=".example.com" placeholder="my-app" />
    </Stack>
  );
}
