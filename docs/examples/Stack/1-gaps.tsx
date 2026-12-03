import Button from "sparks/Button";
import Heading from "sparks/Heading";
import Stack from "sparks/Stack";
import Text from "sparks/Text";

export default function Gaps() {
  return (
    <Stack gap="group">
      <Stack gap="related">
        <Heading level={3}>Notifications</Heading>
        <Text tone="muted">Sent when someone mentions you.</Text>
      </Stack>
      <Stack direction="horizontal" gap="related">
        <Button accent>Save</Button>
        <Button>Cancel</Button>
      </Stack>
    </Stack>
  );
}
