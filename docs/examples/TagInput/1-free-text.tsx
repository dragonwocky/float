import { TagInput } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function FreeText() {
  const [labels, setLabels] = createSignal(["design", "urgent"]);
  return (
    <TagInput
      label="Labels"
      values={labels()}
      setValues={setLabels}
      placeholder="Add a label"
      hint="Press Enter or type a comma after each."
      class="max-w-sm"
    />
  );
}
