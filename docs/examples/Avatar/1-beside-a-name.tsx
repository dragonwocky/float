import { Avatar, Stack, Text, relative } from "@dragonwocky/float";

import ada from "../ada-lovelace.jpg";

export default function BesideAName() {
  return (
    <Stack>
      <Stack orientation="horizontal" gap="related">
        <Avatar name="Ada Lovelace" picture={ada} />
        <Text>Ada Lovelace deployed web</Text>
      </Stack>
      {/* a picture that fails to load leaves the initial */}
      <Stack orientation="horizontal" gap="related">
        <Avatar name="Grace Hopper" picture={relative("/no-such-picture.png")} />
        <Text>Grace Hopper changed api's environment</Text>
      </Stack>
      <Stack orientation="horizontal" gap="related">
        <Avatar name="Alan Turing" />
        <Text>Alan Turing created the project</Text>
      </Stack>
    </Stack>
  );
}
