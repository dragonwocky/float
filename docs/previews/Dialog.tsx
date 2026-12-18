import { Button, Heading, Input, Stack, Surface } from "@dragonwocky/float";

// open, as it's shown over the page
export default function Dialog() {
  return (
    <Surface variant="overlay" pad="loose" class="w-96">
      <Stack gap="group">
        <Heading level={3}>Rename</Heading>
        <Input label="Name" value="Quarterly report" />
        <Stack orientation="horizontal" gap="related" justify="end">
          <Button>Cancel</Button>
          <Button variant="accent">Rename</Button>
        </Stack>
      </Stack>
    </Surface>
  );
}
