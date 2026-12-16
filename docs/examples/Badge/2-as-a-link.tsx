import { Badge, Stack } from "@dragonwocky/float";

// each opens a list of everything with that label
export default function AsALink() {
  return (
    <Stack orientation="horizontal" gap="related">
      <Badge href="#badge">bug</Badge>
      <Badge href="#badge">design</Badge>
      <Badge href="#badge" tone="info">
        in review
      </Badge>
    </Stack>
  );
}
