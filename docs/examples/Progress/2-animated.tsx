import { Button, Progress, Stack } from "@dragonwocky/float";
import { createSignal, onCleanup } from "solid-js";

export default function Animated() {
  const [sent, setSent] = createSignal(0),
    [running, setRunning] = createSignal(false);
  let timer: ReturnType<typeof setInterval> | undefined;
  const stop = () => {
      clearInterval(timer);
      setRunning(false);
    },
    // a stand-in for an upload's progress events, in uneven steps as they arrive; from where it
    // was paused, or the start once it's done
    start = () => {
      if (sent() === 100) setSent(0);
      setRunning(true);
      timer = setInterval(() => {
        const next = Math.min(100, sent() + Math.ceil(Math.random() * 6));
        setSent(next);
        if (next === 100) stop();
      }, 120);
    };
  onCleanup(stop);
  return (
    <Stack gap="group" class="max-w-sm">
      <Progress
        label="Uploading report.pdf"
        value={sent()}
        hint={sent() === 100 ? "Uploaded." : undefined}
      />
      <Stack orientation="horizontal" gap="related">
        <Button variant="accent" disabled={running()} onClick={start}>
          {sent() === 0 ? "Upload" : sent() === 100 ? "Upload again" : "Resume"}
        </Button>
        <Button disabled={!running()} onClick={stop}>
          Pause
        </Button>
      </Stack>
    </Stack>
  );
}
