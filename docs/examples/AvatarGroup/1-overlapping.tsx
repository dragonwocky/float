import { Avatar, AvatarGroup, Stack, Text } from "@dragonwocky/float";

import ada from "../ada-lovelace.jpg";

export default function Overlapping() {
  return (
    <Stack orientation="horizontal" gap="related">
      <AvatarGroup label="Ada, Grace, Alan and 4 others" max={3}>
        <Avatar name="Ada Lovelace" picture={ada} />
        <Avatar name="Grace Hopper" />
        <Avatar name="Alan Turing" />
        <Avatar name="Katherine Johnson" />
        <Avatar name="Edsger Dijkstra" />
        <Avatar name="Barbara Liskov" />
        <Avatar name="Donald Knuth" />
      </AvatarGroup>
      <Text>7 members</Text>
    </Stack>
  );
}
