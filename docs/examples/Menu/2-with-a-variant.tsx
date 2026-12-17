import { Button, Icon, Menu, MenuItems, MenuTrigger } from "@dragonwocky/float";
import { AltArrowDownIcon } from "@solar-icons/solid-v2/linear/alt-arrow-down";

export default function WithAVariant() {
  return (
    <Menu>
      <MenuTrigger variant="accent">
        New
        <Icon>
          <AltArrowDownIcon />
        </Icon>
      </MenuTrigger>
      <MenuItems>
        <Button onClick={() => {}}>Project</Button>
        <Button onClick={() => {}}>Team</Button>
      </MenuItems>
    </Menu>
  );
}
