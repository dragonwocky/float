import { Button, Icon, Stack } from "@dragonwocky/float";
import Check from "@lucide/solid/icons/check";
import ChevronLeft from "@lucide/solid/icons/chevron-left";
import ChevronRight from "@lucide/solid/icons/chevron-right";
import Pin from "@lucide/solid/icons/pin";
import X from "@lucide/solid/icons/x";
import { createSignal } from "solid-js";

// only icons, each named by its label, which its tooltip shows
export default function IconToggleAndDisabled() {
  const [pinned, setPinned] = createSignal(false);
  return (
    <Stack orientation="horizontal" gap="related">
      <Button label="Pin" pressed={pinned()} onClick={() => setPinned(!pinned())}>
        <Icon>
          <Pin />
        </Icon>
      </Button>
      {/* the first of them, with none before it */}
      <Button label="Previous" disabled>
        <Icon>
          <ChevronLeft />
        </Icon>
      </Button>
      <Button label="Next">
        <Icon>
          <ChevronRight />
        </Icon>
      </Button>
      {/* a pair that saves or drops an edit in place */}
      <Button label="Save" variant="accent">
        <Icon>
          <Check />
        </Icon>
      </Button>
      <Button label="Discard" variant="danger">
        <Icon>
          <X />
        </Icon>
      </Button>
    </Stack>
  );
}
