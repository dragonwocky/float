import Badge from "sparks/Badge";
import Stack from "sparks/Stack";

export default function States() {
  return (
    <Stack direction="horizontal" gap="related">
      <Badge tone="info">Deploying</Badge>
      <Badge tone="success">Running</Badge>
      <Badge tone="warning">Degraded</Badge>
      <Badge tone="danger">Stopped</Badge>
      <Badge tone="neutral">Unknown</Badge>
      <Badge>v2.4.0</Badge>
    </Stack>
  );
}
