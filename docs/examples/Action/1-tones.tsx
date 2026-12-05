import Check from "@lucide/solid/icons/check";
import Copy from "@lucide/solid/icons/copy";
import Trash from "@lucide/solid/icons/trash";
import X from "@lucide/solid/icons/x";
import Action from "sparks/Action";
import Icon from "sparks/Icon";
import Stack from "sparks/Stack";

export default function Tones() {
  return (
    <Stack direction="horizontal" gap="related">
      <Action label="Copy">
        <Icon>
          <Copy />
        </Icon>
      </Action>
      <Action label="Delete" tone="danger">
        <Icon>
          <Trash />
        </Icon>
      </Action>
      <Action label="Save" tone="confirm">
        <Icon>
          <Check />
        </Icon>
      </Action>
      <Action label="Discard" tone="discard">
        <Icon>
          <X />
        </Icon>
      </Action>
    </Stack>
  );
}
