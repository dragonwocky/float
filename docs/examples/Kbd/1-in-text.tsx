import { Kbd, mod, Text } from "@dragonwocky/float";

export default function InText() {
  return (
    <Text>
      Press <Kbd>{mod}</Kbd> <Kbd>K</Kbd> to search, or <Kbd>⇧</Kbd> <Kbd>⌥</Kbd> <Kbd>N</Kbd> for a
      new page.
    </Text>
  );
}
