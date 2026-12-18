import { DateRangeInput } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function WithTimes() {
  const [from, setFrom] = createSignal<string>(),
    [to, setTo] = createSignal<string>();
  return (
    <DateRangeInput
      label="Maintenance window"
      time
      from={from()}
      to={to()}
      setFrom={setFrom}
      setTo={setTo}
      class="max-w-sm"
    />
  );
}
