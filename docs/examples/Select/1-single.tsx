import { Select } from "@dragonwocky/sparks";
import { createSignal } from "solid-js";

export default function Single() {
  const [region, setRegion] = createSignal<string>();
  return (
    <Select
      label="Region"
      placeholder="Choose a region"
      value={region()}
      setValue={setRegion}
      options={[
        { value: "syd", label: "Sydney" },
        { value: "sin", label: "Singapore" },
        { value: "fra", label: "Frankfurt" },
        { value: "iad", label: "Virginia" },
        { value: "sfo", label: "San Francisco" },
        { value: "gru", label: "São Paulo", disabled: true },
      ]}
    />
  );
}
