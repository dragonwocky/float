import type { JSX } from "@solidjs/web";
import { createUniqueId, Show } from "solid-js";

import type { Class } from "../types";
import Label from "./Label";

const inputClass = (error?: string) => [
  "w-full rounded-md text-current placeholder:text-sp-subtle",
  // the outline covers the border, rather than going around it
  "border focus-visible:-outline-offset-1",
  "bg-sp-raised dark:bg-transparent border-sp-border",
  error && "ring-1 ring-sp-danger outline-sp-danger",
];

type Native = Pick<
  JSX.InputHTMLAttributes<HTMLInputElement>,
  "type" | "name" | "required" | "autocomplete" | "inputmode" | "spellcheck"
>;

export default function Input(
  props: Native & {
    label: string;
    // for a field whose purpose is clear from where it sits
    hideLabel?: boolean;
    // an example of what to type, not instructions, which go in the label
    placeholder?: string;
    error?: string;
    value?: string;
    setValue?: (value: string) => void;
    ref?: JSX.Ref<HTMLInputElement>;
    class?: Class;
  },
) {
  const id = createUniqueId();
  return (
    <div>
      <Label for={id} class={props.hideLabel && "sr-only"}>
        {props.label}
      </Label>
      <input
        id={id}
        data-bone
        type={props.type}
        name={props.name}
        required={props.required}
        autocomplete={props.autocomplete}
        inputmode={props.inputmode}
        spellcheck={props.spellcheck}
        value={props.value ?? ""}
        ref={props.ref}
        onInput={(e) => props.setValue?.(e.currentTarget.value)}
        placeholder={props.placeholder}
        aria-invalid={props.error ? "true" : undefined}
        aria-describedby={props.error ? `${id}-error` : undefined}
        class={[inputClass(props.error), "px-3 py-1.25 text-sm/5", props.class]}
      />
      {/* always there, so an error that appears is announced */}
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

export { inputClass };
