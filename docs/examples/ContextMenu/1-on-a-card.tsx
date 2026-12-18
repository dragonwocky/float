import {
  Button,
  ContextMenu,
  ContextMenuItems,
  ContextMenuTrigger,
  Icon,
  mod,
  Separator,
  Surface,
  Text,
} from "@dragonwocky/float";
import { CopyIcon } from "@solar-icons/solid-v2/bold/copy";
import { PenIcon } from "@solar-icons/solid-v2/bold/pen";
import { TrashBinMinimalisticIcon } from "@solar-icons/solid-v2/bold/trash-bin-minimalistic";

export default function OnACard() {
  return (
    <ContextMenu>
      <ContextMenuTrigger>
        <Surface pad="loose" class="max-w-xs">
          {/* focusable, so the context menu key can open it too */}
          <div tabindex="0">
            <Text tone="muted">Right-click here, or focus it and press Shift+F10.</Text>
          </div>
        </Surface>
      </ContextMenuTrigger>
      <ContextMenuItems label="report.pdf">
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
        <Separator />
        <Button variant="danger" onClick={() => {}}>
          <Icon>
            <TrashBinMinimalisticIcon />
          </Icon>
          Delete
        </Button>
      </ContextMenuItems>
    </ContextMenu>
  );
}
