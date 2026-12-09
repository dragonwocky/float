import { DateRange, Stack, Text } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function Filtering() {
  const [from, setFrom] = createSignal<string>(),
    [to, setTo] = createSignal<string>();
  return (
    <Stack gap="related" class="max-w-sm">
      <DateRange label="Dates" from={from()} to={to()} setFrom={setFrom} setTo={setTo} />
      <Text size="small" tone="muted">
        {from() && to() ? `${from()} to ${to()}` : from() || to() || "Any date"}
      </Text>
    </Stack>
  );
}
