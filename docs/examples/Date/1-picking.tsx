import { Date } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function Picking() {
  const [day, setDay] = createSignal<string>();
  return <Date label="Due" value={day()} setValue={setDay} class="max-w-sm" />;
}
