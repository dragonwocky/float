import { AspectRatio, Stack } from "@dragonwocky/float";

import ada from "../ada-lovelace.jpg";

export default function APicture() {
  return (
    <Stack orientation="horizontal" gap="group" class="items-start">
      <AspectRatio ratio={16 / 9} class="w-64">
        <img src={ada} alt="Ada Lovelace" />
      </AspectRatio>
      <AspectRatio ratio={1} class="w-32">
        <img src={ada} alt="Ada Lovelace" />
      </AspectRatio>
    </Stack>
  );
}
