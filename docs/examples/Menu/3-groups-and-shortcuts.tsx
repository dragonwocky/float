import { Button, ctrl, Icon, Menu, mod } from "@dragonwocky/float";
import Copy from "@lucide/solid/icons/copy";
import Ellipsis from "@lucide/solid/icons/ellipsis";
import Pencil from "@lucide/solid/icons/pencil";
import Share from "@lucide/solid/icons/share";
import Star from "@lucide/solid/icons/star";
import Trash from "@lucide/solid/icons/trash";

// as a Palette's: entries under their group's name, with their keys at their end
export default function GroupsAndShortcuts() {
  return (
    <Menu
      items={[
        { group: "Edit", label: "Rename", icon: () => <Pencil />, shortcut: ["F2"], onSelect() {} },
        {
          group: "Edit",
          label: "Duplicate",
          icon: () => <Copy />,
          shortcut: [mod, "D"],
          onSelect() {},
        },
        {
          group: "Share",
          label: "Copy link",
          icon: () => <Share />,
          shortcut: [ctrl, "L"],
          onSelect() {},
        },
        { group: "Share", label: "Add to favourites", icon: () => <Star />, onSelect() {} },
        "separator",
        // a Button among them shows its shortcut at its end too
        <Button variant="danger" shortcut={[mod, "⌫"]} onClick={() => {}}>
          <Icon>
            <Trash />
          </Icon>
          Delete
        </Button>,
      ]}
    >
      <Button label="More actions">
        <Icon>
          <Ellipsis />
        </Icon>
      </Button>
    </Menu>
  );
}
