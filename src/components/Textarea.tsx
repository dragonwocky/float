import { inputClass } from "../styles";
import type { Class } from "../types";
import Field, { validation } from "./Field";

// prose that may run to several lines; it grows as it's typed into, as the CodeEditor does,
// rather than being dragged larger
export default function Textarea(props: {
  label: string;
  hideLabel?: boolean;
  placeholder?: string;
  hint?: string;
  error?: string;
  // what's wrong with a value, checked with the browser's own checks, e.g. required
  validate?: (value: string) => string | undefined;
  minlength?: number;
  maxlength?: number;
  value?: string;
  setValue?: (value: string) => void;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  class?: Class;
}) {
  const valid = validation(props, () => props.value);
  return (
    <Field label={props.label} hideLabel={props.hideLabel} hint={props.hint} error={valid.error()}>
      {(control) => (
        <textarea
          {...control}
          data-bone
          name={props.name}
          required={props.required}
          disabled={props.disabled}
          placeholder={props.placeholder}
          minlength={props.minlength}
          maxlength={props.maxlength}
          value={props.value ?? ""}
          ref={valid.ref}
          onInput={(event) => {
            props.setValue?.(event.currentTarget.value);
            valid.onInput(event);
          }}
          onChange={valid.onChange}
          onInvalid={valid.onInvalid}
          class={[
            inputClass(valid.error()),
            "block w-full px-4 py-2.5 text-sm/6 min-h-20 max-h-96 field-sizing-content resize-none",
            props.class,
          ]}
        />
      )}
    </Field>
  );
}
