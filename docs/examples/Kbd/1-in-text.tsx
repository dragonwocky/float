import { Kbd, KbdGroup, mod, Text } from "@dragonwocky/float";

// a key on its own, or a KbdGroup for keys pressed together
export default function InText() {
  return (
    <Text>
      Press <Kbd>/</Kbd> to search, or <KbdGroup keys={[mod, "⇧", "N"]} /> for a new page.
    </Text>
  );
}
