import { Segmented } from "@dragonwocky/sparks";
import { createSignal } from "solid-js";

export default function Period() {
  const [period, setPeriod] = createSignal("week");
  return (
    <Segmented
      label="Period"
      value={period()}
      setValue={setPeriod}
      options={[
        { value: "day", label: "Day" },
        { value: "week", label: "Week" },
        { value: "month", label: "Month" },
        { value: "year", label: "Year", disabled: true },
      ]}
    />
  );
}
