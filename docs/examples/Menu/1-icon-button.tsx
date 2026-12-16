import { Button, Icon, Menu, Separator } from "@dragonwocky/float";
import Copy from "@lucide/solid/icons/copy";
import Ellipsis from "@lucide/solid/icons/ellipsis";
import FolderInput from "@lucide/solid/icons/folder-input";
import Pencil from "@lucide/solid/icons/pencil";
import Trash from "@lucide/solid/icons/trash";

export default function IconButton() {
  return (
    <Menu
      trigger={
        <Button label="More actions">
          <Icon>
            <Ellipsis />
          </Icon>
        </Button>
      }
    >
      <Button onClick={() => {}}>
        <Icon>
          <Pencil />
        </Icon>
        Rename
      </Button>
      <Button onClick={() => {}}>
        <Icon>
          <Copy />
        </Icon>
        Duplicate
      </Button>
      <Button disabled>
        <Icon>
          <FolderInput />
        </Icon>
        Move
      </Button>
      <Separator />
      <Button variant="danger" onClick={() => {}}>
        <Icon>
          <Trash />
        </Icon>
        Delete
      </Button>
    </Menu>
  );
}
