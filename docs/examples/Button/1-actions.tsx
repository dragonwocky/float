import { Button, Icon, Stack } from "@dragonwocky/sparks";
import Plus from "@lucide/solid/icons/plus";

export default function Actions() {
  return (
    <Stack direction="horizontal" gap="related">
      <Button accent>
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
