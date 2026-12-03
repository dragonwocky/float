import Plus from "@lucide/solid/icons/plus";
import Button from "sparks/Button";
import { Inline } from "sparks/Stack";

export default function Actions() {
  return (
    <Inline gap="related">
      <Button accent>
        <Plus />
        New project
      </Button>
      <Button>Import</Button>
      <Button disabled>Export</Button>
    </Inline>
  );
}
