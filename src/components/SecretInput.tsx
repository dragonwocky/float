import { createSignal, Show, untrack } from "solid-js";

import { createReveal, MASK, RevealButton } from "../reveal";
import type { Class } from "../types";
import type { FieldProps } from "./Field";
import Input from "./Input";

// a field for a value that's kept out of sight, e.g. an api key: dots until it's revealed with its
// button, or focused to edit it
export default function SecretInput(
  props: FieldProps & {
    placeholder?: string;
    validate?: (value: string) => string | undefined;
    value?: string;
    // without it, it keeps what's typed itself, as an Input does
    setValue?: (value: string) => void;
    // shown, e.g. by a button that reveals every one; with setRevealed, its own button sets it
    // too, and without, it has none, e.g. false for a value shown only while it's focused
    revealed?: boolean;
    setRevealed?: (revealed: boolean) => void;
    name?: string;
    required?: boolean;
    disabled?: boolean;
    minlength?: number;
    maxlength?: number;
    class?: Class;
  },
) {
  const reveal = createReveal(props),
    [typed, setTyped] = createSignal(untrack(() => props.value) ?? ""),
    value = () => (props.setValue ? (props.value ?? "") : typed()),
    [focused, setFocused] = createSignal(false),
    // an empty one has nothing to hide, and shows its placeholder
    shown = () => reveal.revealed() || focused() || !value(),
    // its button isn't the field, so focusing it leaves the value hidden
    field = (event: FocusEvent) => event.target instanceof HTMLInputElement;
  return (
    <div
      class="min-w-0"
      onFocusIn={(event) => field(event) && setFocused(true)}
      onFocusOut={(event) => field(event) && setFocused(false)}
    >
      <Input
        label={props.label}
        hideLabel={props.hideLabel}
        optional={props.optional}
        hint={props.hint}
        error={props.error}
        validate={props.validate}
        // hidden, the field holds nothing, so the value isn't in the page to be read or copied;
        // a form gets it from the hidden input below instead
        value={shown() ? value() : ""}
        setValue={(next) => {
          setTyped(next);
          props.setValue?.(next);
        }}
        placeholder={shown() ? props.placeholder : MASK}
        required={props.required && shown()}
        disabled={props.disabled}
        minlength={props.minlength}
        maxlength={props.maxlength}
        autocomplete="off"
        spellcheck={false}
        suffix={
          reveal.toggles() ? (
            <RevealButton
              label={props.label}
              revealed={reveal.revealed()}
              onClick={reveal.toggle}
            />
          ) : undefined
        }
        class={[
          "font-mono",
          // on the box around it and its button, or on the field itself without one
          shown()
            ? "placeholder-shown:font-sans [&_input:placeholder-shown]:font-sans"
            : "placeholder:text-fl-muted [&_input::placeholder]:text-fl-muted",
          props.class,
        ]}
      />
      <Show when={props.name}>
        <input type="hidden" name={props.name} value={value()} />
      </Show>
    </div>
  );
}
