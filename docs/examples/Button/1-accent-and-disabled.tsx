import { Button, Icon, Stack, toast } from "@dragonwocky/sparks";
import Plus from "@lucide/solid/icons/plus";

export default function AccentAndDisabled() {
  return (
    <Stack direction="horizontal" gap="related">
      <Button accent shortcut={["N"]} onClick={() => toast("A project would be made here.")}>
        <Icon>
          <Plus />
        </Icon>
        New project
      </Button>
      <Button>Import</Button>
      <Button disabled>Export</Button>
    </Stack>
  );
}
