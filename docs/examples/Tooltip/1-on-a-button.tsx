import Button from "sparks/Button";
import { shortcuts } from "sparks/shortcuts";

export default function OnAButton() {
  return <Button shortcut={shortcuts.commandMenu}>Search</Button>;
}
