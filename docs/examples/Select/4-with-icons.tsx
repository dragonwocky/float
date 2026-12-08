import { Select } from "@dragonwocky/sparks";
import DollarSign from "@lucide/solid/icons/dollar-sign";
import Euro from "@lucide/solid/icons/euro";
import JapaneseYen from "@lucide/solid/icons/japanese-yen";
import PoundSterling from "@lucide/solid/icons/pound-sterling";
import { createSignal } from "solid-js";

export default function WithIcons() {
  const [currency, setCurrency] = createSignal("aud");
  return (
    <Select
      label="Currency"
      value={currency()}
      setValue={setCurrency}
      options={[
        { value: "aud", label: "Australian dollar", icon: () => <DollarSign /> },
        { value: "eur", label: "Euro", icon: () => <Euro /> },
        { value: "gbp", label: "Pound sterling", icon: () => <PoundSterling /> },
        { value: "jpy", label: "Japanese yen", icon: () => <JapaneseYen /> },
      ]}
      class="max-w-xs"
    />
  );
}
