import Plus from "@lucide/solid/icons/plus";
import { Button, Icon, Stack } from "sparks";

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
