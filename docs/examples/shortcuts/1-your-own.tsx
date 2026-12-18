import { isShortcut, KbdGroup, mod, Text, toast } from "@dragonwocky/float";
import { onSettled } from "solid-js";

export default function YourOwn() {
  onSettled(() => {
    const onKeydown = (event: KeyboardEvent) => {
      if (!isShortcut(event, "s", { mod: true })) return;
      event.preventDefault();
      toast.success("Saved");
    };
    addEventListener("keydown", onKeydown);
    return () => removeEventListener("keydown", onKeydown);
  });
  return (
    <Text>
      Press <KbdGroup keys={[mod, "S"]} run /> to save, or <KbdGroup keys={[mod, "K"]} run /> to
      search.
    </Text>
  );
}
