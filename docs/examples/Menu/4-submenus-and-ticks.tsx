import { Button, Icon, Menu, MenuItems, MenuTrigger, Separator } from "@dragonwocky/float";
import { MenuDotsIcon } from "@solar-icons/solid-v2/bold/menu-dots";
import { createSignal } from "solid-js";

// a Menu among the items is a submenu, at their side; a pressed Button is ticked or not
export default function SubmenusAndTicks() {
  const [wrap, setWrap] = createSignal(true),
    [minimap, setMinimap] = createSignal(false);
  return (
    <Menu>
      <MenuTrigger label="View options">
        <Icon>
          <MenuDotsIcon />
        </Icon>
      </MenuTrigger>
      <MenuItems>
        <Button pressed={wrap()} onClick={() => setWrap(!wrap())}>
          Word wrap
        </Button>
        <Button pressed={minimap()} onClick={() => setMinimap(!minimap())}>
          Minimap
        </Button>
        <Separator />
        <Menu>
          <MenuTrigger>Export as</MenuTrigger>
          <MenuItems>
            <Button onClick={() => {}}>PDF</Button>
            <Button onClick={() => {}}>Markdown</Button>
            <Button onClick={() => {}}>Plain text</Button>
          </MenuItems>
        </Menu>
        <Button disabled>Print</Button>
      </MenuItems>
    </Menu>
  );
}
