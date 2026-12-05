import { createSignal } from "solid-js";
import Radio from "sparks/Radio";

export default function Plan() {
  const [plan, setPlan] = createSignal("monthly");
  return (
    <Radio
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
