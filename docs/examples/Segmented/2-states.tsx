import { createSignal } from "solid-js";
import Segmented from "sparks/Segmented";
import Stack from "sparks/Stack";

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
      <Segmented label="Layout" disabled value="list" options={views} />
    </Stack>
  );
}
