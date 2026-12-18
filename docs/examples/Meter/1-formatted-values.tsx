import { Meter, Stack } from "@dragonwocky/float";

export default function FormattedValues() {
  return (
    <Stack gap="group" class="max-w-sm">
      <Meter label="Seats" value={7} max={10} format={(seats) => `${seats} of 10`} />
      <Meter
        label="Storage"
        value={38}
        max={64}
        format={(gb) => `${gb} of 64 GB`}
        hint="Old backups are cleared after 30 days."
      />
    </Stack>
  );
}
