import { Button, Icon, Stack } from "@dragonwocky/float";
import { CheckIcon } from "@solar-icons/solid-v2/bold/check";
import { CloseIcon } from "@solar-icons/solid-v2/bold/close";
import { PinIcon } from "@solar-icons/solid-v2/bold/pin";
import { AltArrowLeftIcon } from "@solar-icons/solid-v2/linear/alt-arrow-left";
import { AltArrowRightIcon } from "@solar-icons/solid-v2/linear/alt-arrow-right";
import { createSignal } from "solid-js";

// only icons, each named by its label, which its tooltip shows
export default function IconToggleAndDisabled() {
  const [pinned, setPinned] = createSignal(false);
  return (
    <Stack orientation="horizontal" gap="related">
      <Button label="Pin" pressed={pinned()} onClick={() => setPinned(!pinned())}>
        <Icon>
          <PinIcon />
        </Icon>
      </Button>
      {/* the first of them, with none before it */}
      <Button label="Previous" disabled>
        <Icon>
          <AltArrowLeftIcon />
        </Icon>
      </Button>
      <Button label="Next">
        <Icon>
          <AltArrowRightIcon />
        </Icon>
      </Button>
      {/* a pair that saves or drops an edit in place */}
      <Button label="Save" variant="accent">
        <Icon>
          <CheckIcon />
        </Icon>
      </Button>
      <Button label="Discard" variant="danger">
        <Icon>
          <CloseIcon />
        </Icon>
      </Button>
    </Stack>
  );
}
