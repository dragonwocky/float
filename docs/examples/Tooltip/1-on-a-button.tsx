import { Button, mod } from "@dragonwocky/float";

export default function OnAButton() {
  return (
    <Button variant="secondary" shortcut={[mod, "K"]}>
      Search
    </Button>
  );
}
