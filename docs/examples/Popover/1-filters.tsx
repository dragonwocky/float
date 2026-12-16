import { Button, Checkbox, Icon, Popover, Stack } from "@dragonwocky/float";
import Filter from "@lucide/solid/icons/list-filter";
import { createSignal } from "solid-js";

export default function Filters() {
  const [open, setOpen] = createSignal(true),
    [mine, setMine] = createSignal(false);
  return (
    <Popover
      label="Filters"
      class="w-56"
      trigger={
        <Button variant="secondary">
          <Icon>
            <Filter />
          </Icon>
          Filters
        </Button>
      }
    >
      <Stack gap="related">
        <Checkbox label="Open" checked={open()} setChecked={setOpen} />
        <Checkbox label="Assigned to me" checked={mine()} setChecked={setMine} />
      </Stack>
    </Popover>
  );
}
