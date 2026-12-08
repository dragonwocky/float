import { Action, Icon, Stack } from "@dragonwocky/sparks";
import ChevronLeft from "@lucide/solid/icons/chevron-left";
import ChevronRight from "@lucide/solid/icons/chevron-right";
import Pin from "@lucide/solid/icons/pin";
import { createSignal } from "solid-js";

export default function ToggleAndDisabled() {
  const [pinned, setPinned] = createSignal(false);
  return (
    <Stack direction="horizontal" gap="related">
      <Action label="Pin" pressed={pinned()} onClick={() => setPinned(!pinned())}>
        <Icon>
          <Pin />
        </Icon>
      </Action>
      {/* the first of them, with none before it */}
      <Action label="Previous" disabled>
        <Icon>
          <ChevronLeft />
        </Icon>
      </Action>
      <Action label="Next">
        <Icon>
          <ChevronRight />
        </Icon>
      </Action>
    </Stack>
  );
}
