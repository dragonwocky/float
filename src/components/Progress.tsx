import { Bar, type Fill } from "../bar";
import type { Class } from "../types";
import Field from "./Field";

// how far along something is, e.g. an upload, drawn as a Slider's track, with its value
// beside its label
export default function Progress(props: {
  label: string;
  hideLabel?: boolean;
  // left out while it's unknown, e.g. before an upload's size is: a bar slides across
  value?: number;
  max?: number;
  // how its value is written; a percentage otherwise
  format?: (value: number) => string;
  hint?: string;
  // its fill: a status's colour, or the accent otherwise
  tone?: Fill;
  class?: Class;
}) {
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
        <Bar
          fraction={props.value === undefined ? undefined : props.value / max()}
          fill={props.tone ?? "accent"}
        >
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
