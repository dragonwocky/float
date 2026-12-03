import { createUniqueId, For, Show } from "solid-js";

import type { Class } from "../types";
import { checkClass } from "./Checkbox";

type Option = { value: string; label: string; description?: string; disabled?: boolean };

// one of a few options, all in view
export default function RadioGroup(props: {
  label: string;
  options: Option[];
  value?: string;
  setValue?: (value: string) => void;
  // the name submitted with a form; unique, unless given
  name?: string;
  class?: Class;
}) {
  const id = createUniqueId();
  return (
    <fieldset class={props.class}>
      <legend class="mb-2.5 text-xs font-medium text-sp-muted">
        <span data-bone="text">{props.label}</span>
      </legend>
      <div class="flex flex-col gap-y-3">
        <For each={props.options}>
          {(option) => (
            <label
              data-untrimmed
              class="flex items-start gap-2 text-sm cursor-pointer has-disabled:cursor-default has-disabled:text-sp-subtle"
            >
              <span class="flex items-center h-lh">
                <input
                  type="radio"
                  data-bone
                  name={props.name ?? id}
                  value={option.value}
                  checked={option.value === props.value}
                  disabled={option.disabled}
                  onChange={() => props.setValue?.(option.value)}
                  class={[checkClass, "rounded-full disabled:cursor-default"]}
                />
              </span>
              <span class="flex flex-col gap-y-1.5">
                <span data-bone="text">{option.label}</span>
                <Show when={option.description}>
                  <span class="text-xs text-sp-muted">{option.description}</span>
                </Show>
              </span>
            </label>
          )}
        </For>
      </div>
    </fieldset>
  );
}

export { type Option };
