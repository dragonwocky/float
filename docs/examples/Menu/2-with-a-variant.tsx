import { Button, Icon, Menu } from "@dragonwocky/float";
import ChevronDown from "@lucide/solid/icons/chevron-down";

export default function WithAVariant() {
  return (
    <Menu
      trigger={
        <Button variant="accent">
          New
          <Icon>
            <ChevronDown />
          </Icon>
        </Button>
      }
    >
      <Button onClick={() => {}}>Project</Button>
      <Button onClick={() => {}}>Team</Button>
    </Menu>
  );
}
