import Check from "@lucide/solid/icons/check";
import Copy from "@lucide/solid/icons/copy";
import Trash from "@lucide/solid/icons/trash";
import X from "@lucide/solid/icons/x";
import Icon from "sparks/Icon";
import IconButton from "sparks/IconButton";
import Stack from "sparks/Stack";

export default function Tones() {
  return (
    <Stack direction="horizontal" gap="related">
      <IconButton label="Copy">
        <Icon>
          <Copy />
        </Icon>
      </IconButton>
      <IconButton label="Delete" tone="danger">
        <Icon>
          <Trash />
        </Icon>
      </IconButton>
      <IconButton label="Save" tone="confirm">
        <Icon>
          <Check />
        </Icon>
      </IconButton>
      <IconButton label="Discard" tone="discard">
        <Icon>
          <X />
        </Icon>
      </IconButton>
    </Stack>
  );
}
