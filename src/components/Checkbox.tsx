// linear, as bold's tick and dash are filled shapes, which can't be stroked heavier
import { CheckIcon } from "@solar-icons/solid-v2/linear/check";
import { MinusIcon } from "@solar-icons/solid-v2/linear/minus";
import { createUniqueId, Show } from "solid-js";

import { checkClass, checkLabelClass } from "../styles";
import type { Class } from "../types";
import { Beside, described, Optional, type FieldProps } from "./Field";

// a native checkbox, restyled, with its label beside it, which toggles it too; the icon only
// draws the tick
// the box itself, as a task's in rich text is drawn too; Ticks come after it
const boxClass = (error?: string) =>
  [
    "peer size-4.5 rounded-sm",
    ...checkClass(error),
    // half-ticked, filled as a checked one is, with a dash; the mark brings the motion
    "indeterminate:border-transparent indeterminate:bg-fl-accent",
  ]
    .filter(Boolean)
    .join(" ");

// a box's tick and dash, drawn over it by its state
const Ticks = () => (
  <>
    <CheckIcon
      aria-hidden="true"
      strokeWidth={3}
      // grows from the centre as it fades in, easing at both ends; only fades with reduced motion
      class={[
        "pointer-events-none absolute inset-0 m-auto size-3.5 text-fl-on-accent",
        "opacity-0 scale-0 peer-checked:opacity-100 peer-checked:scale-100 motion-reduce:scale-100",
        "peer-indeterminate:opacity-0 transition-[opacity,scale] duration-160 ease-[cubic-bezier(0.45,0,0.4,1)] motion-reduce:transition-none",
        // the browser's own box draws its state in forced colours
        "forced-colors:hidden",
      ].join(" ")}
    />
    {/* half-ticked: a dash, so it isn't told from a checked box by the fill alone */}
    <MinusIcon
      aria-hidden="true"
      strokeWidth={3}
      class={[
        "pointer-events-none absolute inset-0 m-auto size-3.5 text-fl-on-accent",
        "opacity-0 scale-0 peer-indeterminate:opacity-100 peer-indeterminate:scale-100 motion-reduce:scale-100",
        "transition-[opacity,scale] duration-160 ease-[cubic-bezier(0.45,0,0.4,1)] motion-reduce:transition-none forced-colors:hidden",
      ].join(" ")}
    />
  </>
);

export default function Checkbox(
  // its hint is under its label, as an option's description is in Radios
  props: FieldProps & {
    /** Whether it's checked. */
    checked: boolean;
    /**
     * Half-ticked: filled, with a dash, e.g. a checkbox that selects all when only some are.
     * Clicking it checks it.
     */
    mixed?: boolean;
    /** Called when it's toggled. */
    setChecked?: (checked: boolean) => void;
    /** Fades it to half, with its label. */
    disabled?: boolean;
    /** The name submitted with a form. */
    name?: string;
    /** On its label. */
    class?: Class;
  },
) {
  const id = createUniqueId();
  return (
    <label data-untrimmed class={["inline-flex", checkLabelClass, props.class]}>
      {/* a line tall, so it centres on the first line of its untrimmed label */}
      <span class="relative flex items-center h-lh">
        <input
          // a property, with no attribute; read as "mixed" by screen readers, and cleared on a click
          prop:indeterminate={!!props.mixed}
          type="checkbox"
          data-bone
          name={props.name}
          checked={props.checked}
          disabled={props.disabled}
          aria-invalid={props.error ? "true" : undefined}
          aria-describedby={described(id, props)}
          onChange={(event) => props.setChecked?.(event.currentTarget.checked)}
          class={boxClass(props.error)}
        />
        <Ticks />
      </span>
      <Beside id={id} hint={props.hint} error={props.error}>
        <span class={props.hideLabel && "sr-only"}>
          <span data-bone="text">{props.label}</span>
          <Show when={props.optional}>
            <Optional />
          </Show>
        </span>
      </Beside>
    </label>
  );
}

export { boxClass, Ticks };
