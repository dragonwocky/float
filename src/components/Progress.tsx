import { Bar } from "../bar";
import type { Class } from "../types";
import Field, { type FieldProps } from "./Field";

// how far along something is, e.g. an upload, drawn as a Slider's track, with its value
// beside its label
// it's read, not filled in, so has no error or optional
export default function Progress(
  props: Pick<FieldProps, "label" | "hideLabel" | "hint"> & {
    /**
     * How far along it is; left out while that's unknown, e.g. before an upload's size is, and a
     * short bar slides across.
     */
    value?: number;
    /**
     * Its value when done.
     * @default 100
     */
    max?: number;
    /** How its value is written, e.g. "3 of 8". */
    format?: (value: number) => string;
    /** On its wrapper. */
    class?: Class;
  },
) {
  const max = () => props.max ?? 100,
    text = () =>
      props.value === undefined
        ? undefined
        : (props.format?.(props.value) ?? `${Math.round((props.value / max()) * 100)}%`);
  return (
    <Field
      label={props.label}
      hideLabel={props.hideLabel}
      hint={props.hint}
      class={props.class}
      aside={<span class="text-xs font-medium tabular-nums text-fl-fg">{text()}</span>}
    >
      {(control) => (
        <Bar fraction={props.value === undefined ? undefined : props.value / max()}>
          <progress
            {...control}
            value={props.value}
            max={max()}
            // read out as written, e.g. "3 of 8" rather than "38%"
            aria-valuetext={props.format && text()}
            class="sr-only"
          />
        </Bar>
      )}
    </Field>
  );
}
