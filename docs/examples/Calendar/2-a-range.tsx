import { Calendar, Surface } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function ARange() {
  const [from, setFrom] = createSignal<string>(),
    [to, setTo] = createSignal<string>();
  return (
    <Surface pad="normal" class="w-fit">
      <Calendar label="Stay" from={from()} to={to()} setFrom={setFrom} setTo={setTo} />
    </Surface>
  );
}
