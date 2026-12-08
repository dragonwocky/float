import { Heading, Surface, Text } from "@dragonwocky/sparks";

export default function Card() {
  return (
    <Surface pad="normal" class="max-w-sm">
      <Heading level={3}>Storage</Heading>
      <Text>2.4 GB of 10 GB used.</Text>
    </Surface>
  );
}
