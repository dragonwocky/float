import { Button, Icon, Menu } from "@dragonwocky/float";
import ChevronDown from "@lucide/solid/icons/chevron-down";

export default function WithAVariant() {
  return (
    <Menu
      items={[
        { label: "Project", onSelect: () => {} },
        { label: "Team", onSelect: () => {} },
      ]}
    >
      <Button variant="accent">
        New
        <Icon>
          <ChevronDown />
        </Icon>
      </Button>
    </Menu>
  );
}
