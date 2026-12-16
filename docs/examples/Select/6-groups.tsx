import { Select } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function Groups() {
  const [zone, setZone] = createSignal("Australia/Sydney");
  return (
    <Select
      label="Time zone"
      value={zone()}
      setValue={setZone}
      options={[
        { value: "Australia/Sydney", label: "Sydney", group: "Oceania" },
        { value: "Pacific/Auckland", label: "Auckland", group: "Oceania" },
        { value: "Asia/Singapore", label: "Singapore", group: "Asia" },
        { value: "Asia/Tokyo", label: "Tokyo", group: "Asia" },
        { value: "Europe/Berlin", label: "Berlin", group: "Europe" },
        { value: "Europe/London", label: "London", group: "Europe" },
      ]}
    />
  );
}
