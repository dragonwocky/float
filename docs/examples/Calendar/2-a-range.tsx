import { Calendar, Stack, Surface, Text } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function ARange() {
  const [from, setFrom] = createSignal<string>(),
    [to, setTo] = createSignal<string>();
  return (
    <Surface pad="normal" class="w-fit">
      <Stack gap="group">
        <Calendar label="Stay" from={from()} to={to()} setFrom={setFrom} setTo={setTo} />
        <Text size="small" tone="muted">
          {from() ? `${from()} to ${to() ?? "…"}` : "Pick your first night"}
        </Text>
      </Stack>
    </Surface>
  );
}
