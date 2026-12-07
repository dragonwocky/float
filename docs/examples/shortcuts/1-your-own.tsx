import { onSettled } from "solid-js";
import { isShortcut, Kbd, mod, shortcuts, Text, toast } from "sparks";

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
      Press <Kbd>{mod}</Kbd> <Kbd>S</Kbd> to save, or{" "}
      {shortcuts.commands.keys.map((key) => (
        <>
          <Kbd>{key}</Kbd>{" "}
        </>
      ))}
      to search.
    </Text>
  );
}
