import { Surface, Text } from "@dragonwocky/float";

export default function WithATitle() {
  return (
    <Surface title="Storage" description="across every project" pad="normal" class="max-w-sm">
      <Text>2.4 GB of 10 GB used.</Text>
    </Surface>
  );
}
