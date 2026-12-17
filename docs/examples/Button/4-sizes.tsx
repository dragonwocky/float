import { Button, Icon, Stack } from "@dragonwocky/float";
import { PenIcon } from "@solar-icons/solid-v2/bold/pen";

// an icon alone is as tall as one with text, at either size
export default function Sizes() {
  return (
    <Stack gap="group">
      <Stack orientation="horizontal" gap="related">
        <Button variant="secondary">Edit</Button>
        <Button variant="secondary" label="Edit">
          <Icon>
            <PenIcon />
          </Icon>
        </Button>
      </Stack>
      <Stack orientation="horizontal" gap="related">
        <Button variant="secondary" size="small">
          Edit
        </Button>
        <Button variant="secondary" size="small" label="Edit">
          <Icon>
            <PenIcon />
          </Icon>
        </Button>
      </Stack>
    </Stack>
  );
}
