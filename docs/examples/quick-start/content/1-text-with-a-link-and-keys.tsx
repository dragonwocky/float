import { KbdGroup, Link, mod, Text } from "@dragonwocky/float";

export default function TextWithALinkAndKeys() {
  return (
    <Text>
      Press <KbdGroup keys={[mod, "K"]} run /> to search, or read <Link href="#">the docs</Link>.
    </Text>
  );
}
