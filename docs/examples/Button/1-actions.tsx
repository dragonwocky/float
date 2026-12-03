import Plus from "@lucide/solid/icons/plus";
import Button from "sparks/Button";
import Stack from "sparks/Stack";

export default function Actions() {
  return (
    <Stack direction="horizontal" gap="related">
      <Button accent>
        <Plus />
        New project
      </Button>
      <Button>Import</Button>
      <Button disabled>Export</Button>
    </Stack>
  );
}
