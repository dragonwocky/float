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
import { CopyIcon } from "@solar-icons/solid-v2/bold/copy";
import { MenuDotsIcon } from "@solar-icons/solid-v2/bold/menu-dots";
import { PenIcon } from "@solar-icons/solid-v2/bold/pen";
import { ShareIcon } from "@solar-icons/solid-v2/bold/share";
import { StarIcon } from "@solar-icons/solid-v2/bold/star";
import { TrashBinMinimalisticIcon } from "@solar-icons/solid-v2/bold/trash-bin-minimalistic";

// as a Palette's: items under their group's name, with their keys at their end
export default function GroupsAndShortcuts() {
  return (
    <Menu>
      <MenuTrigger label="More actions">
        <Icon>
          <MenuDotsIcon />
        </Icon>
      </MenuTrigger>
      <MenuItems>
        <MenuGroup label="Edit">
          <Button shortcut={["F2"]} onClick={() => {}}>
            <Icon>
              <PenIcon />
            </Icon>
            Rename
          </Button>
          <Button shortcut={[mod, "D"]} onClick={() => {}}>
            <Icon>
              <CopyIcon />
            </Icon>
            Duplicate
          </Button>
        </MenuGroup>
        <MenuGroup label="Share">
          <Button shortcut={[ctrl, "L"]} onClick={() => {}}>
            <Icon>
              <ShareIcon />
            </Icon>
            Copy link
          </Button>
          <Button onClick={() => {}}>
            <Icon>
              <StarIcon />
            </Icon>
            Add to favourites
          </Button>
        </MenuGroup>
        <Separator />
        <Button variant="danger" shortcut={[mod, "⌫"]} onClick={() => {}}>
          <Icon>
            <TrashBinMinimalisticIcon />
          </Icon>
          Delete
        </Button>
      </MenuItems>
    </Menu>
  );
}
