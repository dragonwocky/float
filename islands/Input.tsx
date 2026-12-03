import type { JSX } from "@solidjs/web";
import { createUniqueId, Show } from "solid-js";

import { inputClass } from "../styles";
import type { Class } from "../types";
import Label from "./Label";

type Native = Pick<
  JSX.InputHTMLAttributes<HTMLInputElement>,
  "name" | "required" | "autocomplete" | "inputmode" | "spellcheck"
>;

// the types it's drawn for: checkbox and radio are Checkbox and RadioGroup, and month and
// week fall back to text in some browsers. search is for Search, which adds its landmark
type Type =
  | "text"
  | "email"
  | "password"
  | "tel"
  | "url"
  | "search"
  | "number"
  | "date"
  | "time"
  | "datetime-local"
  | "color";

export default function Input(
  props: Native & {
    type?: Type;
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
        // a colour's value can't be empty
        value={props.value ?? (props.type === "color" ? "#000000" : "")}
        ref={props.ref}
        onInput={(e) => props.setValue?.(e.currentTarget.value)}
        placeholder={props.placeholder}
        aria-invalid={props.error ? "true" : undefined}
        aria-describedby={props.error ? `${id}-error` : undefined}
        class={[
          inputClass(props.error),
          // a colour's swatch fills it, so it isn't padded, and every swatch is the same size
          // as tall whatever the type, as some native pickers are a pixel taller
          "h-8",
          props.type === "color" ? "w-16 cursor-pointer" : "w-full px-3 py-1.25 text-sm/5",
          props.class,
        ]}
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
