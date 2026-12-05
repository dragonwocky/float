import { createSignal } from "solid-js";
import Slider from "sparks/Slider";
import Stack from "sparks/Stack";

export default function Volume() {
  const [volume, setVolume] = createSignal(40),
    [delay, setDelay] = createSignal(1.5);
  return (
    <Stack gap="group" class="max-w-sm">
      <Slider label="Volume" value={volume()} setValue={setVolume} format={(v) => `${v}%`} />
      <Slider
        label="Delay"
        value={delay()}
        setValue={setDelay}
        min={0}
        max={5}
        step={0.5}
        format={(v) => `${v}s`}
        hint="How long to wait before playing."
      />
    </Stack>
  );
}
