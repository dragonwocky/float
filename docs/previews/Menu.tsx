import { Button, Icon, Separator, Stack, Surface } from "@dragonwocky/float";
import { CopyIcon } from "@solar-icons/solid-v2/bold/copy";
import { PenIcon } from "@solar-icons/solid-v2/bold/pen";
import { TrashBinMinimalisticIcon } from "@solar-icons/solid-v2/bold/trash-bin-minimalistic";
import { AltArrowDownIcon } from "@solar-icons/solid-v2/linear/alt-arrow-down";

// open, below its button
export default function Menu() {
  return (
    <Stack gap="related" align="start">
      <Button variant="secondary" pressed>
        Actions
        <Icon>
          <AltArrowDownIcon />
        </Icon>
      </Button>
      <Surface variant="overlay" class="flex w-48 flex-col p-1">
        <Button class="justify-start">
          <Icon>
            <PenIcon />
          </Icon>
          Rename
        </Button>
        <Button class="justify-start">
          <Icon>
            <CopyIcon />
          </Icon>
          Duplicate
        </Button>
        <Separator class="my-1" />
        <Button variant="danger" class="justify-start">
          <Icon>
            <TrashBinMinimalisticIcon />
          </Icon>
          Delete
        </Button>
      </Surface>
    </Stack>
  );
}
