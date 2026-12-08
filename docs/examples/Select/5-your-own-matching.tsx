import { match } from "@dragonwocky/psyche";
import { Select } from "@dragonwocky/sparks";
import { createSignal } from "solid-js";

// psyche's fuzzy match: "nwyk" still finds New York
const fuzzy = (query: string, label: string) => match(query, label).score > 0;

export default function YourOwnMatching() {
  const [zone, setZone] = createSignal<string>();
  return (
    <Select
      label="Time zone"
      placeholder="Choose a time zone"
      value={zone()}
      setValue={setZone}
      match={fuzzy}
      options={[
        { value: "Australia/Sydney", label: "Sydney" },
        { value: "Europe/London", label: "London" },
        { value: "America/New_York", label: "New York" },
        { value: "America/Los_Angeles", label: "Los Angeles" },
      ]}
    />
  );
}
