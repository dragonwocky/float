import { Radios } from "@dragonwocky/sparks";
import { createSignal } from "solid-js";

export default function WithDescriptions() {
  const [plan, setPlan] = createSignal("monthly");
  return (
    <Radios
      label="Billing"
      value={plan()}
      setValue={setPlan}
      options={[
        { value: "monthly", label: "Monthly", description: "Billed on the first of each month." },
        { value: "yearly", label: "Yearly", description: "Two months free." },
        { value: "lifetime", label: "Lifetime", disabled: true },
      ]}
    />
  );
}
