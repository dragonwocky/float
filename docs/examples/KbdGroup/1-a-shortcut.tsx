import { KbdGroup, mod, Text } from "@dragonwocky/float";

export default function AShortcut() {
  return (
    <Text>
      Search from anywhere with <KbdGroup keys={[mod, "K"]} />.
    </Text>
  );
}
