import { Slider, Stack } from "@dragonwocky/sparks";
import { createSignal } from "solid-js";

export default function States() {
  const [replicas, setReplicas] = createSignal(1);
  return (
    <Stack gap="group" class="max-w-sm">
      <Slider
        label="Replicas"
        value={replicas()}
        setValue={setReplicas}
        min={1}
        max={8}
        error={replicas() < 2 ? "Run at least 2 to stay up during deploys." : undefined}
      />
      <Slider label="Memory" value={512} max={2048} format={(mb) => `${mb} MB`} disabled />
    </Stack>
  );
}
