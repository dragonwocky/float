import { Date, Stack, Text } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function Picking() {
  const [day, setDay] = createSignal<string>();
  return (
    <Stack gap="related" class="max-w-sm">
      <Date label="Due" value={day()} setValue={setDay} />
      <Text size="small" tone="muted">
        {day() ?? "No day chosen"}
      </Text>
    </Stack>
  );
}
