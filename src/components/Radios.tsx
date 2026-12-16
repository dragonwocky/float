import { createUniqueId, For, Show } from "solid-js";

import { checkClass, checkLabelClass } from "../styles";
import type { Class } from "../types";
import Field, { type FieldProps } from "./Field";

type RadioOption = { value: string; label: string; description?: string; disabled?: boolean };

// one of a few options, all in view
export default function Radios(
  props: FieldProps & {
    options: RadioOption[];
    value?: string;
    setValue?: (value: string) => void;
    // all of its options
    disabled?: boolean;
    // the name submitted with a form; unique, unless given
    name?: string;
    class?: Class;
  },
) {
  const id = createUniqueId();
  return (
    <Field group {...props}>
      {(control) => (
        <div class="flex flex-col gap-y-3">
          <For each={props.options}>
            {(option) => (
              <label data-untrimmed class={["flex", checkLabelClass]}>
                <span class="flex items-center h-lh">
                  <input
                    {...control}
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
      )}
    </Field>
  );
}

export { type RadioOption };
