import { DateInput } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function WithATime() {
  const [at, setAt] = createSignal<string>();
  return <DateInput label="Starts" time value={at()} setValue={setAt} class="max-w-sm" />;
}
