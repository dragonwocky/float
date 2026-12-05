import Select from "sparks/Select";
import Stack from "sparks/Stack";

const plans = [
  { value: "hobby", label: "Hobby" },
  { value: "pro", label: "Pro" },
];

export default function States() {
  return (
    <Stack gap="group">
      <Select label="Plan" hint="Billed monthly." value="hobby" options={plans} />
      <Select
        label="Seat plan"
        placeholder="Choose a plan"
        error="Choose a plan."
        options={plans}
      />
      <Select label="Team plan" value="pro" options={plans} disabled />
    </Stack>
  );
}
