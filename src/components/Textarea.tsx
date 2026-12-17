import { omit } from "solid-js";

import { fieldInset, inputClass } from "../styles";
import type { Class } from "../types";
import Field, { type FieldProps, validation } from "./Field";
import ScrollArea from "./ScrollArea";

// prose that may run to several lines; it grows as it's typed into, as the CodeEditor does,
// rather than being dragged larger
export default function Textarea(
  props: FieldProps & {
    placeholder?: string;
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
