import { Textarea } from "@dragonwocky/sparks";
import { createSignal } from "solid-js";

export default function Validated() {
  const [notes, setNotes] = createSignal("");
  return (
    <Textarea
      label="Release notes"
      placeholder="What changed, and why"
      value={notes()}
      setValue={setNotes}
      validate={(value) => (value.trim() ? undefined : "Add a line about what changed.")}
    />
  );
}
