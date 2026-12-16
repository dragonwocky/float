import { Button, ButtonGroup, Icon, Stack } from "@dragonwocky/float";
import Centre from "@lucide/solid/icons/text-align-center";
import End from "@lucide/solid/icons/text-align-end";
import Start from "@lucide/solid/icons/text-align-start";

export default function Toolbar() {
  return (
    <Stack orientation="horizontal" gap="group">
      <ButtonGroup label="Export">
        <Button variant="secondary">CSV</Button>
        <Button variant="secondary">JSON</Button>
        <Button variant="secondary">PDF</Button>
      </ButtonGroup>
      {/* only icons, each named by its label */}
      <ButtonGroup label="Alignment">
        <Button variant="secondary" label="Align left">
          <Icon>
            <Start />
          </Icon>
        </Button>
        <Button variant="secondary" label="Centre">
          <Icon>
            <Centre />
          </Icon>
        </Button>
        <Button variant="secondary" label="Align right">
          <Icon>
            <End />
          </Icon>
        </Button>
      </ButtonGroup>
    </Stack>
  );
}
