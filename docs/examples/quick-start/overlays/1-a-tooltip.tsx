import { Button, Icon } from "@dragonwocky/float";
import { SettingsIcon } from "@solar-icons/solid-v2/bold/settings";

// a Button with a label shows it in a Tooltip
export default function ATooltip() {
  return (
    <Button variant="secondary" label="Settings">
      <Icon>
        <SettingsIcon />
      </Icon>
    </Button>
  );
}
