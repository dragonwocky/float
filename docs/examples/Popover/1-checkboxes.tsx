import { Checkbox, Icon, Popover, PopoverContent, PopoverTrigger, Stack } from "@dragonwocky/float";
import { FilterIcon } from "@solar-icons/solid-v2/bold/filter";
import { createSignal } from "solid-js";

export default function Checkboxes() {
  const [open, setOpen] = createSignal(true),
    [mine, setMine] = createSignal(false);
  return (
    <Popover>
      <PopoverTrigger variant="secondary">
        <Icon>
          <FilterIcon />
        </Icon>
        Filters
      </PopoverTrigger>
      <PopoverContent label="Filters" class="w-56">
        <Stack>
          <Checkbox label="Open" checked={open()} setChecked={setOpen} />
          <Checkbox label="Assigned to me" checked={mine()} setChecked={setMine} />
        </Stack>
      </PopoverContent>
    </Popover>
  );
}
