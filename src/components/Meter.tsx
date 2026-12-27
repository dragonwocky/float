import { Bar, type Fill } from "../bar";
import type { Class } from "../types";
import Field, { type FieldProps } from "./Field";

// how good a measure is, by how far its value is from the range optimum is in: there, green;
// next to it, yellow; across from it, red. without low or high, it's the accent
const fillOf = (props: {
  value: number;
  min: number;
  max: number;
  low?: number;
  high?: number;
  optimum?: number;
}): Fill => {
  if (props.low === undefined && props.high === undefined) return "accent";
  const low = props.low ?? props.min,
    high = props.high ?? props.max,
    range = (value: number) => (value < low ? 0 : value > high ? 2 : 1),
    away = Math.abs(range(props.value) - range(props.optimum ?? (props.min + props.max) / 2));
  return (["success", "warning", "danger"] as const)[away]!;
};

// a measure within a known range, e.g. disk use or a quota, which isn't progress: a native
// meter, drawn as Progress is, with its value beside its label
// it's read, not filled in, so has no error or optional
export default function Meter(
  props: Pick<FieldProps, "label" | "hideLabel" | "hint"> & {
    /** The measure. */
    value: number;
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
    /** Where its low range ends; below it is one range, up to `high` another. */
    low?: number;
    /** Where its high range starts. */
    high?: number;
    /** A value in its best range, e.g. `0` when less is better; the middle otherwise. */
    optimum?: number;
    /** How its value is written, e.g. "38 of 64 GB"; a percentage otherwise. */
    format?: (value: number) => string;
    /** On its wrapper. */
    class?: Class;
  },
) {
  const min = () => props.min ?? 0,
    max = () => props.max ?? 100,
    fraction = () => (props.value - min()) / (max() - min()),
    text = () => props.format?.(props.value) ?? `${Math.round(fraction() * 100)}%`;
  return (
    <Field
      label={props.label}
      hideLabel={props.hideLabel}
      hint={props.hint}
      class={props.class}
      aside={<span class="text-xs font-medium tabular-nums text-fl-fg">{text()}</span>}
    >
      {(control) => (
        <Bar
          fraction={fraction()}
          fill={fillOf({ ...props, value: props.value, min: min(), max: max() })}
        >
          <meter
            {...control}
            value={props.value}
            min={min()}
            max={max()}
            low={props.low}
            high={props.high}
            optimum={props.optimum}
            // read out as written, e.g. "38 of 64 GB" rather than "59%"
            aria-valuetext={props.format ? text() : undefined}
            class="sr-only"
          />
        </Bar>
      )}
    </Field>
  );
}
