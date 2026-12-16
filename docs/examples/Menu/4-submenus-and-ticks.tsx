import { Button, Icon, Menu, Separator } from "@dragonwocky/float";
import Ellipsis from "@lucide/solid/icons/ellipsis";
import { createSignal } from "solid-js";

// a Menu among the items is a submenu, at their side; a pressed Button is ticked or not
export default function SubmenusAndTicks() {
  const [wrap, setWrap] = createSignal(true),
    [minimap, setMinimap] = createSignal(false);
  return (
    <Menu
      trigger={
        <Button label="View options">
          <Icon>
            <Ellipsis />
          </Icon>
        </Button>
      }
    >
      <Button pressed={wrap()} onClick={() => setWrap(!wrap())}>
        Word wrap
      </Button>
      <Button pressed={minimap()} onClick={() => setMinimap(!minimap())}>
        Minimap
      </Button>
      <Separator />
      <Menu trigger={<Button>Export as</Button>}>
        <Button onClick={() => {}}>PDF</Button>
        <Button onClick={() => {}}>Markdown</Button>
        <Button onClick={() => {}}>Plain text</Button>
      </Menu>
      <Button disabled>Print</Button>
    </Menu>
  );
}
