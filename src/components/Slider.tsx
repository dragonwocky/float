import type { Class } from "../types";
import Field from "./Field";

// a number from a range, picked by dragging; a native range input, restyled, with its value
// beside its label
export default function Slider(props: {
  label: string;
  hideLabel?: boolean;
  value: number;
  setValue?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  // how its value is written, e.g. as a percentage
  format?: (value: number) => string;
  hint?: string;
  error?: string;
  name?: string;
  disabled?: boolean;
  class?: Class;
}) {
  const min = () => props.min ?? 0,
    max = () => props.max ?? 100,
    text = () => props.format?.(props.value) ?? `${props.value}`,
    fill = () => `${((props.value - min()) / (max() - min() || 1)) * 100}%`;
  return (
    <Field
      label={props.label}
      hideLabel={props.hideLabel}
      hint={props.hint}
      error={props.error}
      class={props.class}
      aside={<span class="text-xs font-medium tabular-nums text-fl-fg">{text()}</span>}
    >
      {(control) => (
        <input
          {...control}
          type="range"
          data-bone
          name={props.name}
          min={min()}
          max={max()}
          step={props.step}
          value={props.value}
          disabled={props.disabled}
          // read out as written, e.g. "40%" rather than "40"
          aria-valuetext={props.format ? text() : undefined}
          onInput={(event) => props.setValue?.(event.currentTarget.valueAsNumber)}
          style={{ "--fill": fill() }}
          class={[
            "block w-full h-4 m-0 rounded-full appearance-none bg-transparent cursor-pointer",
            "disabled:cursor-default disabled:opacity-50 forced-colors:appearance-auto",
            // the track, filled in the accent colour up to the thumb
            "[&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:rounded-full",
            "[&::-webkit-slider-runnable-track]:bg-[linear-gradient(to_right,var(--color-fl-accent)_var(--fill),var(--color-fl-selected)_var(--fill))]",
            "[&::-moz-range-track]:h-1.5 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-fl-selected",
            "[&::-moz-range-progress]:h-1.5 [&::-moz-range-progress]:rounded-full [&::-moz-range-progress]:bg-fl-accent",
            // the thumb, centred on the track
            "[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:-mt-1.25 [&::-webkit-slider-thumb]:size-4",
            "[&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow",
            "[&::-webkit-slider-thumb]:ring [&::-webkit-slider-thumb]:ring-black/10",
            "[&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:rounded-full",
            "[&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:shadow [&::-moz-range-thumb]:ring [&::-moz-range-thumb]:ring-black/10",
          ]}
        />
      )}
    </Field>
  );
}
