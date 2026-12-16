import { Button, Icon, Inline, Stack } from "@dragonwocky/float";
import Copy from "@lucide/solid/icons/copy";

// beside a toolbar's buttons, where a paragraph can't go
export default function InlineText() {
  return (
    <Stack orientation="horizontal" gap="related" align="center">
      <Inline tone="danger" size="small" alert>
        Couldn't copy to the clipboard.
      </Inline>
      <Button label="Copy">
        <Icon>
          <Copy />
        </Icon>
      </Button>
    </Stack>
  );
}
