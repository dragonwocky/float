import { createUniqueId, For, Show } from "solid-js";

import FieldGroup from "../group";
import { checkClass, checkLabelClass } from "../styles";
import type { Class } from "../types";
import type { FieldProps } from "./Field";

type RadioOption = {
  /** What's picked. */
  value: string;
  /** What it's called. */
  label: string;
  /** Under its label, when that needs one. */
  description?: string;
  /** Can't be picked. */
  disabled?: boolean;
};

// one of a few options, all in view
export default function Radios(
  props: FieldProps & {
    /** `{ value, label, description?, disabled? }`. */
    options: RadioOption[];
    /** The chosen option's value. */
    value?: string;
    /** Called when another is chosen. */
    setValue?: (value: string) => void;
    /** Disables every option, fading each to half. */
    disabled?: boolean;
    /** The name submitted with a form. Unique unless given. */
    name?: string;
    /** On its `<fieldset>`. */
    class?: Class;
  },
) {
  const id = createUniqueId();
  return (
    <FieldGroup {...props}>
      <div class="flex flex-col gap-y-3">
        <For each={props.options}>
          {(option) => (
            <label data-untrimmed class={["flex", checkLabelClass]}>
              <span class="flex items-center h-lh">
                <input
                  aria-invalid={props.error ? "true" : undefined}
                  type="radio"
                  data-bone
                  name={props.name ?? id}
                  value={option.value}
                  checked={option.value === props.value}
                  disabled={option.disabled}
                  onChange={() => props.setValue?.(option.value)}
                  class={["size-5 rounded-full", checkClass(props.error, true)]}
                />
              </span>
              <span class="flex flex-col gap-y-1.5">
                <span data-bone="text">{option.label}</span>
                <Show when={option.description}>
                  <span class="text-sm text-fl-muted">{option.description}</span>
                </Show>
              </span>
            </label>
          )}
        </For>
      </div>
    </FieldGroup>
  );
}

export { type RadioOption };
