import { Button, Icon, Stack, toast } from "@dragonwocky/float";
import Plus from "@lucide/solid/icons/plus";
import Trash from "@lucide/solid/icons/trash";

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
          <Plus />
        </Icon>
        New project
      </Button>
      <Button variant="secondary">Import</Button>
      <Button>Share</Button>
      <Button variant="danger">
        <Icon>
          <Trash />
        </Icon>
        Delete
      </Button>
      <Button disabled>Export</Button>
    </Stack>
  );
}
