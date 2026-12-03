import Plus from "@lucide/solid/icons/plus";
import Button from "sparks/Button";
import Icon from "sparks/Icon";
import Stack from "sparks/Stack";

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
