import {
  Button,
  ctrl,
  Icon,
  Menu,
  MenuGroup,
  MenuItems,
  MenuTrigger,
  mod,
  Separator,
} from "@dragonwocky/float";
import Copy from "@lucide/solid/icons/copy";
import Ellipsis from "@lucide/solid/icons/ellipsis";
import Pencil from "@lucide/solid/icons/pencil";
import Share from "@lucide/solid/icons/share";
import Star from "@lucide/solid/icons/star";
import Trash from "@lucide/solid/icons/trash";

// as a Palette's: items under their group's name, with their keys at their end
export default function GroupsAndShortcuts() {
  return (
    <Menu>
      <MenuTrigger label="More actions">
        <Icon>
          <Ellipsis />
        </Icon>
      </MenuTrigger>
      <MenuItems>
        <MenuGroup label="Edit">
          <Button shortcut={["F2"]} onClick={() => {}}>
            <Icon>
              <Pencil />
            </Icon>
            Rename
          </Button>
          <Button shortcut={[mod, "D"]} onClick={() => {}}>
            <Icon>
              <Copy />
            </Icon>
            Duplicate
          </Button>
        </MenuGroup>
        <MenuGroup label="Share">
          <Button shortcut={[ctrl, "L"]} onClick={() => {}}>
            <Icon>
              <Share />
            </Icon>
            Copy link
          </Button>
          <Button onClick={() => {}}>
            <Icon>
              <Star />
            </Icon>
            Add to favourites
          </Button>
        </MenuGroup>
        <Separator />
        <Button variant="danger" shortcut={[mod, "⌫"]} onClick={() => {}}>
          <Icon>
            <Trash />
          </Icon>
          Delete
        </Button>
      </MenuItems>
    </Menu>
  );
}
