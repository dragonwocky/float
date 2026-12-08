import { isShortcut, Kbd, mod, Text, toast } from "@dragonwocky/sparks";
import { onSettled } from "solid-js";

export default function YourOwn() {
  onSettled(() => {
    const onKeydown = (event: KeyboardEvent) => {
      if (!isShortcut(event, "s", { mod: true })) return;
      event.preventDefault();
      toast("Saved", "success");
    };
    addEventListener("keydown", onKeydown);
    return () => removeEventListener("keydown", onKeydown);
  });
  return (
    <Text>
      Press <Kbd>{mod}</Kbd> <Kbd>S</Kbd> to save, or <Kbd>{mod}</Kbd> <Kbd>K</Kbd> to search.
    </Text>
  );
}
