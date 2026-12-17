import { Button, Icon, Menu, MenuItems, MenuTrigger, Separator } from "@dragonwocky/float";
import { CopyIcon } from "@solar-icons/solid-v2/bold/copy";
import { FolderDownIcon } from "@solar-icons/solid-v2/bold/folder-down";
import { MenuDotsIcon } from "@solar-icons/solid-v2/bold/menu-dots";
import { PenIcon } from "@solar-icons/solid-v2/bold/pen";
import { TrashBinMinimalisticIcon } from "@solar-icons/solid-v2/bold/trash-bin-minimalistic";

export default function IconButton() {
  return (
    <Menu>
      <MenuTrigger label="More actions">
        <Icon>
          <MenuDotsIcon />
        </Icon>
      </MenuTrigger>
      <MenuItems>
        <Button onClick={() => {}}>
          <Icon>
            <PenIcon />
          </Icon>
          Rename
        </Button>
        <Button onClick={() => {}}>
          <Icon>
            <CopyIcon />
          </Icon>
          Duplicate
        </Button>
        <Button disabled>
          <Icon>
            <FolderDownIcon />
          </Icon>
          Move
        </Button>
        <Separator />
        <Button variant="danger" onClick={() => {}}>
          <Icon>
            <TrashBinMinimalisticIcon />
          </Icon>
          Delete
        </Button>
      </MenuItems>
    </Menu>
  );
}
