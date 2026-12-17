import { Select } from "@dragonwocky/float";
import { DollarIcon } from "@solar-icons/solid-v2/bold/dollar";
import { EuroIcon } from "@solar-icons/solid-v2/bold/euro";
import { PoundIcon } from "@solar-icons/solid-v2/bold/pound";
import { YenIcon } from "@solar-icons/solid-v2/bold/yen";
import { createSignal } from "solid-js";

export default function WithIcons() {
  const [currency, setCurrency] = createSignal("aud");
  return (
    <Select
      label="Currency"
      value={currency()}
      setValue={setCurrency}
      options={[
        { value: "aud", label: "Australian dollar", icon: () => <DollarIcon /> },
        { value: "eur", label: "Euro", icon: () => <EuroIcon /> },
        { value: "gbp", label: "Pound sterling", icon: () => <PoundIcon /> },
        { value: "jpy", label: "Japanese yen", icon: () => <YenIcon /> },
      ]}
      class="max-w-xs"
    />
  );
}
