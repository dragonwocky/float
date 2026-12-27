import type { JSX } from "@solidjs/web";
import { children, createSignal, Show, untrack } from "solid-js";

import { createReveal, MASK, RevealButton } from "../reveal";
import type { Class } from "../types";
import type { FieldProps } from "./Field";
import Input from "./Input";

// a field for a value that's kept out of sight, e.g. an api key: dots until it's revealed with its
// button, or focused to edit it
export default function SecretInput(
  props: FieldProps & {
    /** As on Input, shown while it's empty. */
    placeholder?: string;
    /** As on Input. */
    validate?: (value: string) => string | undefined;
    /** What's in it. */
    value?: string;
    /** Called as it's typed into. Without it, it keeps what's typed itself. */
    setValue?: (value: string) => void;
    /**
     * Shown, e.g. by a button that reveals every one. Without `setRevealed`, it has no button of
     * its own; leave it undefined for its button to decide.
     */
    revealed?: boolean;
    /** Called when its button is pressed. */
    setRevealed?: (revealed: boolean) => void;
    /** What its button says it reveals or hides, e.g. a secret's name; its label by default. */
    reveals?: string;
    /** As on Input, before its button, e.g. another that fills it in. */
    suffix?: JSX.Element;
    /** Submits the value with its form, even while it's hidden. */
    name?: string;
    /** Must be filled in; checked by the browser. */
    required?: boolean;
    /** Fades it to half. */
    disabled?: boolean;
    /** The fewest characters it takes. */
    minlength?: number;
    /** The most characters it takes. */
    maxlength?: number;
    /** On the box around the field and its button. */
    class?: Class;
  },
) {
  const suffix = children(() => props.suffix),
    reveal = createReveal(props),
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
          suffix() || reveal.toggles() ? (
            <>
              {suffix()}
              <Show when={reveal.toggles()}>
                <RevealButton
                  label={props.reveals ?? props.label}
                  revealed={reveal.revealed()}
                  onClick={reveal.toggle}
                />
              </Show>
            </>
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
        <input type="hidden" name={props.name} value={value()} disabled={props.disabled} />
      </Show>
    </div>
  );
}
