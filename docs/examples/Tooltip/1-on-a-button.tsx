import { Button, mod } from "@dragonwocky/sparks";

export default function OnAButton() {
  return <Button shortcut={[mod, "K"]}>Search</Button>;
}
