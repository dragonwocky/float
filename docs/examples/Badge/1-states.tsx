import Badge from "sparks/Badge";
import { Inline } from "sparks/Stack";

export default function States() {
  return (
    <Inline gap="related">
      <Badge tone="success">Running</Badge>
      <Badge tone="warning">Degraded</Badge>
      <Badge tone="danger">Stopped</Badge>
      <Badge tone="neutral">Unknown</Badge>
      <Badge>v2.4.0</Badge>
    </Inline>
  );
}
