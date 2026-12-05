import Check from "@lucide/solid/icons/check";
import { createUniqueId } from "solid-js";

import type { Class } from "../types";
import { Beside, described } from "./Field";

// a native checkbox, restyled, with its label beside it, which toggles it too; the icon only
// draws the tick
export default function Checkbox(props: {
  label: string;
  // for a checkbox whose purpose is clear from where it sits, e.g. selecting a table row
  hideLabel?: boolean;
  checked: boolean;
  // half-ticked: filled without a tick, e.g. selecting all when only some are
  mixed?: boolean;
  setChecked?: (checked: boolean) => void;
  // under its label, as a Radio option's description is
  hint?: string;
  error?: string;
  disabled?: boolean;
  name?: string;
  class?: Class;
}) {
  const id = createUniqueId();
  return (
    <label
      data-untrimmed
      class={[
        "inline-flex items-start gap-2 text-sm cursor-pointer",
        "has-disabled:cursor-default has-disabled:opacity-50",
        props.class,
      ]}
    >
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
          class={[
            "peer appearance-none shrink-0 size-4 m-0 rounded-sm border border-sp-border bg-sp-raised dark:not-checked:bg-transparent cursor-pointer",
            // fills at once, so the new state shows straight away; the tick brings the motion
            "not-checked:not-disabled:hover:border-sp-subtle checked:border-sp-accent/60 checked:bg-sp-tint indeterminate:border-sp-accent/60 indeterminate:bg-sp-tint",
            "disabled:cursor-default",
            props.error && "ring-1 ring-sp-danger",
          ]}
        />
        <Check
          aria-hidden="true"
          stroke-width={3}
          // grows from the centre as it fades in, easing at both ends; only fades with reduced motion
          class={[
            "pointer-events-none absolute inset-0 m-auto size-3 text-sp-on-tint",
            "opacity-0 scale-0 peer-checked:opacity-100 peer-checked:scale-100 motion-reduce:scale-100",
            "transition-[opacity,scale] duration-160 ease-[cubic-bezier(0.45,0,0.4,1)]",
          ].join(" ")}
        />
      </span>
      <Beside id={id} hint={props.hint} error={props.error}>
        <span data-bone="text" class={props.hideLabel && "sr-only"}>
          {props.label}
        </span>
      </Beside>
    </label>
  );
}
