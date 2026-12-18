import { omit } from "solid-js";

import { fieldInset, inputClass } from "../styles";
import type { Class } from "../types";
import Field, { type FieldProps, validation } from "./Field";
import ScrollArea from "./ScrollArea";

// prose that may run to several lines; it grows as it's typed into, as a RichEditor does,
// rather than being dragged larger
export default function Textarea(
  props: FieldProps & {
    /** An example value, shown while it's empty. */
    placeholder?: string;
    /**
     * What's wrong with a value, or nothing. Checked with the browser's own checks, e.g. `required`
     * or `minlength`, and shown once it's been left or its form submitted; `error` is shown over
     * it.
     */
    validate?: (value: string) => string | undefined;
    /** The fewest characters it takes. */
    minlength?: number;
    /** The most characters it takes. */
    maxlength?: number;
    /** What's in it. */
    value?: string;
    /** Called as it's typed into. */
    setValue?: (value: string) => void;
    /** Submitted with its form. */
    name?: string;
    /** Must be filled in; checked by the browser. */
    required?: boolean;
    /** Fades it to half. */
    disabled?: boolean;
    /** On its box, which scrolls past 24rem. */
    class?: Class;
  },
) {
  const valid = validation(props, () => props.value);
  return (
    <Field {...omit(props, "class")} error={valid.error()}>
      {(control) => (
        // the box scrolls, rather than the textarea, which grows to fit what's typed
        <ScrollArea
          class={[
            inputClass(valid.error()),
            "max-h-96",
            "has-[textarea:focus-visible]:outline-2 has-[textarea:focus-visible]:-outline-offset-1 outline-fl-accent",
            props.class,
          ]}
        >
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
            // as tall as an Input's two lines, inside the box's border
            class={[
              fieldInset,
              "block w-full py-2.5 text-sm/6 min-h-[calc(--spacing(20)-2px)] field-sizing-content resize-none bg-transparent text-current outline-none placeholder:text-fl-subtle",
            ]}
          />
        </ScrollArea>
      )}
    </Field>
  );
}
