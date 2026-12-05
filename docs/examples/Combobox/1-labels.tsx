import { createSignal } from "solid-js";
import Combobox from "sparks/Combobox";

export default function Labels() {
  const [labels, setLabels] = createSignal(["design", "urgent"]);
  return (
    <Combobox
      label="Labels"
      values={labels()}
      setValues={setLabels}
      placeholder="Add a label"
      hint="Press Enter or type a comma after each."
      class="max-w-sm"
    />
  );
}
