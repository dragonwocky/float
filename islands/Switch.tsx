import { createUniqueId } from "solid-js";

import type { Class } from "../types";
import { Beside, described } from "./Field";

// a setting that's on or off and takes effect at once; drawn by sparks, as only some
// browsers draw a native switch
export default function Switch(props: {
  label: string;
  // for a switch whose purpose is clear from where it sits, e.g. in a table row
  hideLabel?: boolean;
  checked: boolean;
  setChecked?: (checked: boolean) => void;
  // under its label, as a Checkbox's is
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
      <span class="flex items-center h-lh">
        <input
          type="checkbox"
          // @ts-expect-error -- the switch attribute isn't typed yet
          switch
          role="switch"
          data-bone
          name={props.name}
          checked={props.checked}
          disabled={props.disabled}
          aria-invalid={props.error ? "true" : undefined}
          aria-describedby={described(id, props)}
          onChange={(event) => props.setChecked?.(event.currentTarget.checked)}
          class={[
            "relative shrink-0 w-7 h-4 m-0 rounded-full appearance-none cursor-pointer forced-colors:appearance-auto",
            // drawn as a Checkbox is: off, an unchecked box; on, a checked one, its knob as the tick
            "border border-sp-border bg-sp-raised dark:not-checked:bg-transparent",
            "not-checked:not-disabled:hover:border-sp-subtle checked:border-sp-accent/60 checked:bg-sp-tint",
            "before:absolute before:top-px before:left-px before:size-3 before:rounded-full",
            "before:bg-sp-subtle checked:before:bg-sp-on-tint",
            "checked:before:translate-x-3 motion-safe:before:transition-[translate,background-color]",
            "disabled:cursor-default",
            props.error && "ring-1 ring-sp-danger",
          ]}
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
