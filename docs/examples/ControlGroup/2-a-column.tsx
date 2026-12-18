import { Button, ControlGroup, Icon } from "@dragonwocky/float";
import { AddIcon } from "@solar-icons/solid-v2/bold/add";
import { MaximizeIcon } from "@solar-icons/solid-v2/bold/maximize";
import { MinusIcon } from "@solar-icons/solid-v2/bold/minus";

// a canvas's zoom, down its side
export default function AColumn() {
  return (
    <ControlGroup label="Zoom" orientation="vertical">
      <Button variant="secondary" label="Zoom in">
        <Icon>
          <AddIcon />
        </Icon>
      </Button>
      <Button variant="secondary" label="Zoom out">
        <Icon>
          <MinusIcon />
        </Icon>
      </Button>
      <Button variant="secondary" label="Fit to screen">
        <Icon>
          <MaximizeIcon />
        </Icon>
      </Button>
    </ControlGroup>
  );
}
