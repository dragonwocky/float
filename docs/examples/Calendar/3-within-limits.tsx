import { Calendar, Stack, Text } from "@dragonwocky/float";
import { createSignal } from "solid-js";

// as YYYY-MM-DD, in local time, as Canada writes dates
const iso = (date: Date) => date.toLocaleDateString("en-CA");

// only the next 60 days can be picked; the month and year lists skip the rest too
export default function WithinLimits() {
  const now = new Date(),
    min = iso(now),
    max = iso(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 60)),
    [day, setDay] = createSignal<string>();
  return (
    <Stack gap="group">
      <Calendar label="Appointment" value={day()} setValue={setDay} min={min} max={max} />
      <Text size="small" tone="muted">
        {day() ?? `Any day from ${min} to ${max}`}
      </Text>
    </Stack>
  );
}
