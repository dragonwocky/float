import { Input } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function AnInput() {
  const [name, setName] = createSignal("");
  return (
    <Input
      label="Project name"
      hint="Shown on its page."
      value={name()}
      setValue={setName}
      class="max-w-sm"
    />
  );
}
