import { Segmented, Stack } from "@dragonwocky/sparks";
import { createSignal } from "solid-js";

const views = [
  { value: "list", label: "List" },
  { value: "board", label: "Board" },
];

export default function States() {
  const [view, setView] = createSignal("list");
  return (
    <Stack gap="group">
      <Segmented
        label="View"
        hint="Remembered for this project."
        value={view()}
        setValue={setView}
        options={views}
      />
      <Segmented label="Default view" error="Choose a default view." options={views} />
      <Segmented label="Layout" disabled value="list" options={views} />
    </Stack>
  );
}
