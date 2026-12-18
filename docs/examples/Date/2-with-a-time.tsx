import { Date } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function WithATime() {
  const [at, setAt] = createSignal<string>();
  return <Date label="Starts" time value={at()} setValue={setAt} class="max-w-sm" />;
}
