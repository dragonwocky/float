import Stack from "sparks/Stack";
import StatusDot from "sparks/StatusDot";
import Text from "sparks/Text";

export default function Labelled() {
  return (
    <Stack direction="horizontal" gap="related">
      <StatusDot tone="success" label="Online" />
      <Text>Ada Lovelace</Text>
    </Stack>
  );
}
