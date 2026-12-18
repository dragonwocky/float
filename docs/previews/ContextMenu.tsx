import { Button, Icon, Surface, Text } from "@dragonwocky/float";
import { CopyIcon } from "@solar-icons/solid-v2/bold/copy";
import { DocumentIcon } from "@solar-icons/solid-v2/bold/document";
import { PenIcon } from "@solar-icons/solid-v2/bold/pen";

// open where the card was right-clicked
export default function ContextMenu() {
  return (
    <div class="relative pb-20">
      <Surface pad="normal" class="flex w-64 items-center gap-3">
        <Icon tone="muted">
          <DocumentIcon />
        </Icon>
        <Text>report.pdf</Text>
      </Surface>
      <Surface variant="overlay" class="absolute top-8 left-28 flex w-44 flex-col p-1">
        <Button class="justify-start">
          <Icon>
            <PenIcon />
          </Icon>
          Rename
        </Button>
        <Button class="justify-start">
          <Icon>
            <CopyIcon />
          </Icon>
          Copy link
        </Button>
      </Surface>
    </div>
  );
}
