import { Icon, Menu } from "@dragonwocky/sparks";
import Copy from "@lucide/solid/icons/copy";
import Ellipsis from "@lucide/solid/icons/ellipsis";
import Pencil from "@lucide/solid/icons/pencil";
import Trash from "@lucide/solid/icons/trash";

export default function IconButton() {
  return (
    <Menu
      label="More actions"
      items={[
        { label: "Rename", icon: () => <Pencil />, onSelect: () => {} },
        { label: "Duplicate", icon: () => <Copy />, onSelect: () => {} },
        "separator",
        { label: "Delete", icon: () => <Trash />, danger: true, onSelect: () => {} },
      ]}
    >
      <Icon>
        <Ellipsis />
      </Icon>
    </Menu>
  );
}
