import { Calendar } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function OneDay() {
  const [day, setDay] = createSignal<string>();
  return <Calendar label="Delivery day" value={day()} setValue={setDay} />;
}
