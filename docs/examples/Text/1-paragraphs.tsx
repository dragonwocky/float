import Stack from "sparks/Stack";
import Text from "sparks/Text";

export default function Paragraphs() {
  return (
    <Stack>
      <Text>Changes are saved as you make them, and published when you deploy.</Text>
      <Text tone="muted">Nothing has been published yet.</Text>
      <Text tone="muted" size="small">
        Updated 3 minutes ago
      </Text>
    </Stack>
  );
}
