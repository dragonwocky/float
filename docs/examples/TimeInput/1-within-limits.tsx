import { Stack, Text, TimeInput } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function WithinLimits() {
  const [time, setTime] = createSignal<string | undefined>("09:00");
  return (
    <Stack gap="group" class="max-w-xs">
      <TimeInput
        label="Send at"
        hint="In working hours, on the quarter hour."
        value={time()}
        setValue={setTime}
        min="08:00"
        max="18:00"
        step={15}
      />
      <Text tone="muted">{time() ? `Sends daily at ${time()}` : "No time chosen"}</Text>
    </Stack>
  );
}
