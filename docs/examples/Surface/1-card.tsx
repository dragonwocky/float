import { Heading, Stack, Surface, Text } from "@dragonwocky/float";

export default function Card() {
  return (
    <Surface pad="normal" class="max-w-sm">
      <Stack>
        <Heading level={3}>Storage</Heading>
        <Text>2.4 GB of 10 GB used.</Text>
      </Stack>
    </Surface>
  );
}
