import { Button, Icon, Menu, MenuItems, MenuTrigger } from "@dragonwocky/float";
import ChevronDown from "@lucide/solid/icons/chevron-down";

export default function WithAVariant() {
  return (
    <Menu>
      <MenuTrigger variant="accent">
        New
        <Icon>
          <ChevronDown />
        </Icon>
      </MenuTrigger>
      <MenuItems>
        <Button onClick={() => {}}>Project</Button>
        <Button onClick={() => {}}>Team</Button>
      </MenuItems>
    </Menu>
  );
}
