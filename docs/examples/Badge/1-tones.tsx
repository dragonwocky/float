import { Badge, Stack } from "@dragonwocky/float";

export default function Tones() {
  return (
    <Stack orientation="horizontal" gap="related">
      <Badge tone="info">Deploying</Badge>
      <Badge tone="success">Running</Badge>
      <Badge tone="warning">Degraded</Badge>
      <Badge tone="danger">Stopped</Badge>
      <Badge tone="neutral">Unknown</Badge>
      <Badge>v2.4.0</Badge>
    </Stack>
  );
}
