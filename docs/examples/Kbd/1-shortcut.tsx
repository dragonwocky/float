import { platformModifier } from "psyche";
import Kbd from "sparks/Kbd";
import Text from "sparks/Text";

export default function Shortcut() {
  return (
    <Text>
      Press <Kbd>{platformModifier()}</Kbd> <Kbd>K</Kbd> to search, or <Kbd>⇧</Kbd> <Kbd>⌥</Kbd>{" "}
      <Kbd>N</Kbd> for a new page.
    </Text>
  );
}
