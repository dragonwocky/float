import { createUniqueId, Show } from "solid-js";

import { inputClass } from "../styles";
import type { Class } from "../types";
import Label from "./Label";

// prose that may run to several lines; it grows as it's typed into, as the Editor does,
// rather than being dragged larger
export default function Textarea(props: {
  label: string;
  hideLabel?: boolean;
  placeholder?: string;
  error?: string;
  value?: string;
  setValue?: (value: string) => void;
  name?: string;
  required?: boolean;
  class?: Class;
}) {
  const id = createUniqueId();
  return (
    <div>
      <Label for={id} class={props.hideLabel && "sr-only"}>
        {props.label}
      </Label>
      <textarea
        id={id}
        data-bone
        name={props.name}
        required={props.required}
        placeholder={props.placeholder}
        value={props.value ?? ""}
        onInput={(event) => props.setValue?.(event.currentTarget.value)}
        aria-invalid={props.error ? "true" : undefined}
        aria-describedby={props.error ? `${id}-error` : undefined}
        class={[
          inputClass(props.error),
          "block w-full px-3 py-2 text-sm/6 min-h-20 max-h-96 field-sizing-content resize-none",
          props.class,
        ]}
      />
      <div aria-live="polite">
        <Show when={props.error}>
          <p id={`${id}-error`} class="mt-2 text-xs text-sp-danger">
            {props.error}
          </p>
        </Show>
      </div>
    </div>
  );
}
