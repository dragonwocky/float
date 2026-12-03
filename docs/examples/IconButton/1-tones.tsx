import Check from "@lucide/solid/icons/check";
import Copy from "@lucide/solid/icons/copy";
import Trash from "@lucide/solid/icons/trash";
import X from "@lucide/solid/icons/x";
import IconButton from "sparks/IconButton";
import Stack from "sparks/Stack";

export default function Tones() {
  return (
    <Stack direction="horizontal" gap="related">
      <IconButton label="Copy">
        <Copy />
      </IconButton>
      <IconButton label="Delete" tone="danger">
        <Trash />
      </IconButton>
      <IconButton label="Save" tone="confirm">
        <Check />
      </IconButton>
      <IconButton label="Discard" tone="discard">
        <X />
      </IconButton>
    </Stack>
  );
}
