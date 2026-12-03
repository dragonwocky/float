import { Inline } from "sparks/Stack";
import StatusDot from "sparks/StatusDot";
import Text from "sparks/Text";

export default function Labelled() {
  return (
    <Inline gap="related">
      <StatusDot tone="success" label="Online" />
      <Text>Ada Lovelace</Text>
    </Inline>
  );
}
