import Dot from "sparks/Dot";
import Stack from "sparks/Stack";
import Text from "sparks/Text";

export default function Labelled() {
  return (
    <Stack direction="horizontal" gap="related">
      <Dot tone="success" label="Online" />
      <Text>Ada Lovelace</Text>
    </Stack>
  );
}
