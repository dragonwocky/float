import { Avatar, Stack, Text, Icon, relative } from "@dragonwocky/float";

import ada from "../ada-lovelace.jpg";

export default function BesideAName() {
  return (
    <Stack>
      <Stack direction="horizontal" gap="related">
        <Icon>
          <Avatar name="Ada Lovelace" picture={ada} />
        </Icon>
        <Text>Ada Lovelace deployed web</Text>
      </Stack>
      {/* a picture that fails to load leaves the initial */}
      <Stack direction="horizontal" gap="related">
        <Icon>
          <Avatar name="Grace Hopper" picture={relative("/no-such-picture.png")} />
        </Icon>
        <Text>Grace Hopper changed api's environment</Text>
      </Stack>
      <Stack direction="horizontal" gap="related">
        <Icon>
          <Avatar name="Alan Turing" />
        </Icon>
        <Text>Alan Turing created the project</Text>
      </Stack>
    </Stack>
  );
}
