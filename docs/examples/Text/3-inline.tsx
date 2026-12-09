import { Action, Icon, Inline, Stack } from "@dragonwocky/float";
import Copy from "@lucide/solid/icons/copy";

// beside a toolbar's buttons, where a paragraph can't go
export default function InlineText() {
  return (
    <Stack direction="horizontal" gap="related" align="center">
      <Inline tone="danger" size="small" alert>
        Couldn't copy to the clipboard.
      </Inline>
      <Action label="Copy">
        <Icon>
          <Copy />
        </Icon>
      </Action>
    </Stack>
  );
}
