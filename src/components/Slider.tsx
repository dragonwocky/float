import type { Class } from "../types";
import Field, { type FieldProps } from "./Field";

// a number from a range, picked by dragging; a native range input, restyled, with its value
// beside its label
export default function Slider(
  props: Omit<FieldProps, "optional"> & {
    /** Its value. */
    value: number;
    /** Called as it's dragged. */
    setValue?: (value: number) => void;
    /**
     * Its lowest value.
     * @default 0
     */
    min?: number;
    /**
     * Its highest value.
     * @default 100
     */
    max?: number;
    /**
     * What it moves by.
     * @default 1
     */
    step?: number;
    /** How its value is written, e.g. as "40%". */
    format?: (value: number) => string;
    /** Submitted with its form. */
    name?: string;
    /** Fades it to half. */
    disabled?: boolean;
    /** On its wrapper. */
    class?: Class;
  },
) {
  const min = () => props.min ?? 0,
    max = () => props.max ?? 100,
    text = () => props.format?.(props.value) ?? `${props.value}`,
    fill = () => `${((props.value - min()) / (max() - min() || 1)) * 100}%`;
  return (
    <Field
      {...props}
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
