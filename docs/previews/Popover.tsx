import { Button, Checkbox, Icon, Stack, Surface } from "@dragonwocky/float";
import { FilterIcon } from "@solar-icons/solid-v2/bold/filter";

// open, below its button
export default function Popover() {
  return (
    <Stack gap="related" align="start">
      <Button variant="secondary" pressed>
        <Icon>
          <FilterIcon />
        </Icon>
        Filters
      </Button>
      <Surface variant="overlay" pad="normal" class="w-56">
        <Stack gap="related" align="start">
          <Checkbox label="Running" checked />
          <Checkbox label="Degraded" checked />
          <Checkbox label="Stopped" checked={false} />
        </Stack>
      </Surface>
    </Stack>
  );
}
