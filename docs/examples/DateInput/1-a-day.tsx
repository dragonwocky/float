import { DateInput } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function ADay() {
  const [day, setDay] = createSignal<string>();
  return <DateInput label="Due" value={day()} setValue={setDay} class="max-w-sm" />;
}
