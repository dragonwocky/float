import { Select, Stack } from "@dragonwocky/sparks";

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
      <Select label="Team" empty="No teams yet." options={[]} />
    </Stack>
  );
}
