import { createUniqueId, For, Show } from "solid-js";

import type { Class } from "../types";
import Field from "./Field";

type Option = { value: string; label: string; description?: string; disabled?: boolean };

// one of a few options, all in view
export default function Radio(props: {
  label: string;
  hideLabel?: boolean;
  options: Option[];
  value?: string;
  setValue?: (value: string) => void;
  hint?: string;
  error?: string;
  // all of its options
  disabled?: boolean;
  // the name submitted with a form; unique, unless given
  name?: string;
  class?: Class;
}) {
  const id = createUniqueId();
  return (
    <Field
      group
      label={props.label}
      hideLabel={props.hideLabel}
      hint={props.hint}
      error={props.error}
      disabled={props.disabled}
      class={props.class}
    >
      {(control) => (
        <div class="flex flex-col gap-y-3">
          <For each={props.options}>
            {(option) => (
              <label
                data-untrimmed
                class="flex items-start gap-2 text-sm cursor-pointer has-disabled:cursor-default has-disabled:opacity-50"
              >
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
                    class={[
                      "appearance-none shrink-0 size-4 m-0 rounded-full border border-sp-border bg-sp-raised dark:not-checked:bg-transparent cursor-pointer",
                      // fills at once, so the new state shows straight away
                      "not-checked:not-disabled:hover:border-sp-subtle checked:border-sp-accent/60 checked:bg-sp-tint",
                      "disabled:cursor-default",
                      props.error && "ring-1 ring-sp-danger",
                    ]}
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
      )}
    </Field>
  );
}

export { type Option };
