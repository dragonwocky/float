import { Button, Icon, Stack } from "@dragonwocky/float";
import Pencil from "@lucide/solid/icons/pencil";

// an icon alone is as tall as one with text, at either size
export default function Sizes() {
  return (
    <Stack gap="group">
      <Stack direction="horizontal" gap="related">
        <Button variant="secondary">Edit</Button>
        <Button variant="secondary" label="Edit">
          <Icon>
            <Pencil />
          </Icon>
        </Button>
      </Stack>
      <Stack direction="horizontal" gap="related">
        <Button variant="secondary" size="sm">
          Edit
        </Button>
        <Button variant="secondary" size="sm" label="Edit">
          <Icon>
            <Pencil />
          </Icon>
        </Button>
      </Stack>
    </Stack>
  );
}
