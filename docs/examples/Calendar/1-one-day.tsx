import { Calendar, Stack, Text } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function OneDay() {
  const [day, setDay] = createSignal<string>();
  return (
    <Stack gap="group">
      <Calendar label="Delivery day" value={day()} setValue={setDay} />
      <Text size="small" tone="muted">
        {day() ?? "No day picked"}
      </Text>
    </Stack>
  );
}
