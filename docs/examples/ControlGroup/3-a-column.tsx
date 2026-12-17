import { Button, ControlGroup, Icon } from "@dragonwocky/float";
import Maximize from "@lucide/solid/icons/maximize";
import Minus from "@lucide/solid/icons/minus";
import Plus from "@lucide/solid/icons/plus";

// a canvas's zoom, down its side
export default function AColumn() {
  return (
    <ControlGroup label="Zoom" orientation="vertical">
      <Button variant="secondary" label="Zoom in">
        <Icon>
          <Plus />
        </Icon>
      </Button>
      <Button variant="secondary" label="Zoom out">
        <Icon>
          <Minus />
        </Icon>
      </Button>
      <Button variant="secondary" label="Fit to screen">
        <Icon>
          <Maximize />
        </Icon>
      </Button>
    </ControlGroup>
  );
}
