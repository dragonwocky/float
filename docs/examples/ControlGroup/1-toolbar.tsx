import { Button, ControlGroup, Icon, Stack } from "@dragonwocky/float";
import { TextAlignCenterIcon } from "@solar-icons/solid-v2/bold/text-align-center";
import { TextAlignLeftIcon } from "@solar-icons/solid-v2/bold/text-align-left";
import { TextAlignRightIcon } from "@solar-icons/solid-v2/bold/text-align-right";

export default function Toolbar() {
  return (
    <Stack orientation="horizontal" gap="group">
      <ControlGroup label="Export">
        <Button variant="secondary">CSV</Button>
        <Button variant="secondary">JSON</Button>
        <Button variant="secondary">PDF</Button>
      </ControlGroup>
      {/* only icons, each named by its label */}
      <ControlGroup label="Alignment">
        <Button variant="secondary" label="Align left">
          <Icon>
            <TextAlignLeftIcon />
          </Icon>
        </Button>
        <Button variant="secondary" label="Centre">
          <Icon>
            <TextAlignCenterIcon />
          </Icon>
        </Button>
        <Button variant="secondary" label="Align right">
          <Icon>
            <TextAlignRightIcon />
          </Icon>
        </Button>
      </ControlGroup>
    </Stack>
  );
}
