import { Button, Stack } from "@dragonwocky/float";

export default function Buttons() {
  return (
    <Stack orientation="horizontal" gap="related">
      <Button variant="accent">Save</Button>
      <Button variant="secondary">Preview</Button>
      <Button>Cancel</Button>
    </Stack>
  );
}
