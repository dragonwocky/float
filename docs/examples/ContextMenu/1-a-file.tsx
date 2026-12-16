import { Button, ContextMenu, Icon, mod, Separator, Text } from "@dragonwocky/float";
import Copy from "@lucide/solid/icons/copy";
import Pencil from "@lucide/solid/icons/pencil";
import Trash from "@lucide/solid/icons/trash";

export default function AFile() {
  return (
    <ContextMenu
      label="report.pdf"
      trigger={
        // focusable, so the context menu key can open it too
        <div
          tabindex="0"
          class="max-w-xs rounded-lg border border-dashed border-fl-border p-8 text-center"
        >
          <Text tone="muted">Right-click here, or focus it and press Shift+F10.</Text>
        </div>
      }
    >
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
      <Separator />
      <Button variant="danger" onClick={() => {}}>
        <Icon>
          <Trash />
        </Icon>
        Delete
      </Button>
    </ContextMenu>
  );
}
