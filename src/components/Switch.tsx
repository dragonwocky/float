import { createUniqueId, Show } from "solid-js";

import { checkClass, checkLabelClass } from "../styles";
import type { Class } from "../types";
import { Beside, described, Optional, type FieldProps } from "./Field";

// a setting that's on or off and takes effect at once; drawn by float, as only some
// browsers draw a native switch
export default function Switch(
  // its hint is under its label, as a Checkbox's is
  props: FieldProps & {
    /** Whether it's on. */
    checked: boolean;
    /** Called when it's switched. */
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
    // across its field, with the switch at the end, so a column of them lines up on the right;
    // alone where its label's hidden, e.g. in a table's cell, with no gap before it
    <label
      data-untrimmed
      class={[
        props.hideLabel ? "inline-flex" : "flex flex-row-reverse justify-between",
        checkLabelClass,
        props.class,
      ]}
    >
      <span class="shrink-0 flex items-center h-lh">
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
            "relative w-9 h-5 rounded-full forced-colors:appearance-auto",
            // drawn as a Checkbox is: off, an unchecked box; on, a checked one, its knob as the tick
            checkClass(props.error),
            "before:absolute before:top-0.75 before:left-0.75 before:size-3 before:rounded-full",
            "before:bg-fl-subtle checked:before:bg-fl-on-accent",
            "checked:before:translate-x-4 motion-safe:before:transition-[translate,background-color]",
          ]}
        />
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
