import type { JSX } from "@solidjs/web";
import { createMemo } from "solid-js";

// each fill's colour: the accent, or a status's
const fills = {
  accent: "bg-fl-accent",
  neutral: "bg-fl-muted",
  info: "bg-fl-info-fill",
  success: "bg-fl-success-fill",
  warning: "bg-fl-warning-fill",
  danger: "bg-fl-danger-fill",
};

type Fill = keyof typeof fills;

// Progress's and Meter's bar: a Slider's track, filled to a fraction, with the native element,
// its children, unseen for screen readers, as only some browsers can animate a native bar's fill
function Bar(props: { fraction: number; fill: Fill; children: JSX.Element }) {
  // whether it went up since it was last drawn: it glides forward, and snaps back, e.g. reset
  const rising = createMemo<{ value: number; up: boolean }>((last) => ({
    value: props.fraction,
    up: props.fraction >= (last?.value ?? props.fraction),
  }));
  return (
    <div
      data-bone
      class={[
        // a Slider's track, centred in a line as tall as its thumb
        "relative h-1.5 my-1.25 rounded-full overflow-hidden bg-fl-selected",
        "forced-colors:outline forced-colors:outline-1",
      ]}
    >
      {props.children}
      <div
        aria-hidden="true"
        style={{ width: `${Math.min(100, Math.max(0, props.fraction * 100))}%` }}
        class={[
          "h-full rounded-full",
          fills[props.fill],
          rising().up && "transition-[width] duration-300 ease-out motion-reduce:transition-none",
          "forced-colors:forced-color-adjust-none forced-colors:bg-[Highlight]",
        ]}
      />
    </div>
  );
}

export { Bar, type Fill };
