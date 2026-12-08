import { Icon, Menu } from "@dragonwocky/sparks";
import ChevronDown from "@lucide/solid/icons/chevron-down";

export default function AccentButton() {
  return (
    <Menu
      accent
      items={[
        { label: "Project", onSelect: () => {} },
        { label: "Team", onSelect: () => {} },
      ]}
    >
      New
      <Icon>
        <ChevronDown />
      </Icon>
    </Menu>
  );
}
