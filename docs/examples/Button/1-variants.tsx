import { Button, Icon, Stack, toast } from "@dragonwocky/float";
import { AddIcon } from "@solar-icons/solid-v2/bold/add";
import { TrashBinMinimalisticIcon } from "@solar-icons/solid-v2/bold/trash-bin-minimalistic";

// from filled to bare, then one that destroys something, and one that can't be pressed
export default function Variants() {
  return (
    <Stack orientation="horizontal" gap="related">
      <Button
        variant="accent"
        shortcut={["N"]}
        onClick={() => toast("A project would be made here.")}
      >
        <Icon>
          <AddIcon />
        </Icon>
        New project
      </Button>
      <Button variant="secondary">Import</Button>
      <Button>Share</Button>
      <Button variant="danger">
        <Icon>
          <TrashBinMinimalisticIcon />
        </Icon>
        Delete
      </Button>
      <Button disabled>Export</Button>
    </Stack>
  );
}
