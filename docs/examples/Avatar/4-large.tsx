import { Avatar, Stack, Text } from "@dragonwocky/float";

import ada from "../ada-lovelace.jpg";

// beside a name and a line under it, e.g. a comment's author
export default function Large() {
  return (
    <Stack orientation="horizontal" wrap={false}>
      <Avatar name="Ada Lovelace" picture={ada} size="large" />
      <Stack gap="related">
        <Text>Ada Lovelace</Text>
        <Text size="small" tone="muted">
          Commented 2 hours ago
        </Text>
      </Stack>
    </Stack>
  );
}
