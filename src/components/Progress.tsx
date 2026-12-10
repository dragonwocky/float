import { createMemo } from "solid-js";

import type { Class, Tone } from "../types";
import Field from "./Field";

const tones: Record<Tone | "accent", string> = {
  accent: "bg-fl-accent",
  neutral: "bg-fl-muted",
  info: "bg-fl-info-fill",
  success: "bg-fl-success-fill",
  warning: "bg-fl-warning-fill",
  danger: "bg-fl-danger-fill",
};

// how far along something is, e.g. an upload, drawn as a Slider's track, with its value
// beside its label
export default function Progress(props: {
  label: string;
  hideLabel?: boolean;
  value: number;
  max?: number;
  // how its value is written; a percentage otherwise
  format?: (value: number) => string;
  hint?: string;
  // its fill: a status's colour, or the accent otherwise
  tone?: keyof typeof tones;
  class?: Class;
}) {
  const max = () => props.max ?? 100,
    text = () => props.format?.(props.value) ?? `${Math.round((props.value / max()) * 100)}%`,
    // whether it went up since it was last drawn: it glides forward, and snaps back, e.g. reset
    rising = createMemo<{ value: number; up: boolean }>((last) => ({
      value: props.value,
      up: props.value >= (last?.value ?? props.value),
    }));
  return (
    <Field
      label={props.label}
      hideLabel={props.hideLabel}
      hint={props.hint}
      class={props.class}
      aside={<span class="text-xs font-medium tabular-nums text-fl-fg">{text()}</span>}
    >
      {(control) => (
        // drawn by float, as only some browsers can animate a native bar's fill; the native one
        // is still there, unseen, for screen readers
        <div
          data-bone
          class={[
            // a Slider's track, centred in a line as tall as its thumb
            "relative h-1.5 my-1.25 rounded-full overflow-hidden bg-fl-selected",
            "forced-colors:outline forced-colors:outline-1",
          ]}
        >
          <progress
            {...control}
            value={props.value}
            max={max()}
            // read out as written, e.g. "3 of 8" rather than "38%"
            aria-valuetext={props.format ? text() : undefined}
            class="sr-only"
          />
          {/* glides to a higher value, rather than jumping */}
          <div
            aria-hidden="true"
            style={{ width: `${Math.min(100, Math.max(0, (props.value / max()) * 100))}%` }}
            class={[
              "h-full rounded-full",
              tones[props.tone ?? "accent"],
              rising().up
                && "transition-[width] duration-300 ease-out motion-reduce:transition-none",
              "forced-colors:forced-color-adjust-none forced-colors:bg-[Highlight]",
            ]}
          />
        </div>
      )}
    </Field>
  );
}
