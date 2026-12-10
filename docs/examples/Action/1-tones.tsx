import { Action, Icon, Stack } from "@dragonwocky/float";
import Check from "@lucide/solid/icons/check";
import CircleCheck from "@lucide/solid/icons/circle-check";
import Copy from "@lucide/solid/icons/copy";
import Flag from "@lucide/solid/icons/flag";
import Info from "@lucide/solid/icons/info";
import Trash from "@lucide/solid/icons/trash";
import X from "@lucide/solid/icons/x";

export default function Tones() {
  return (
    <Stack direction="horizontal" gap="related">
      <Action label="Copy">
        <Icon>
          <Copy />
        </Icon>
      </Action>
      <Action label="Details" tone="info">
        <Icon>
          <Info />
        </Icon>
      </Action>
      <Action label="Mark as done" tone="success">
        <Icon>
          <CircleCheck />
        </Icon>
      </Action>
      <Action label="Flag" tone="warning">
        <Icon>
          <Flag />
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
