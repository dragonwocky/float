import Pipette from "@lucide/solid/icons/pipette";
import type { JSX } from "@solidjs/web";
import { children, omit, Show } from "solid-js";

import { inputClass } from "../styles";
import type { Class } from "../types";
import Field, { validation } from "./Field";

type Native = Pick<
  JSX.InputHTMLAttributes<HTMLInputElement>,
  | "name"
  | "required"
  | "disabled"
  | "autocomplete"
  | "inputmode"
  | "spellcheck"
  // checked by the browser, and shown as its error
  | "pattern"
  | "min"
  | "max"
  | "step"
  | "minlength"
  | "maxlength"
>;

// the types it's drawn for: checkbox and radio are Checkbox and Radios, and month and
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
    // how to fill it in, under it until there's an error
    hint?: string;
    error?: string;
    // what's wrong with a value, checked with the browser's own checks, e.g. required or pattern
    validate?: (value: string) => string | undefined;
    // in the box, before and after what's typed, e.g. a currency or a unit
    prefix?: JSX.Element;
    suffix?: JSX.Element;
    value?: string;
    setValue?: (value: string) => void;
    ref?: JSX.Ref<HTMLInputElement>;
    class?: Class;
  },
) {
  const valid = validation(props, () => props.value),
    // drawn once, though read twice, as they can be components, e.g. a Button
    prefix = children(() => props.prefix),
    suffix = children(() => props.suffix),
    boxed = () => !!(prefix() || suffix());
  return (
    <Field label={props.label} hideLabel={props.hideLabel} hint={props.hint} error={valid.error()}>
      {(control) => {
        const input = (
          <input
            {...control}
            data-bone={boxed() ? undefined : true}
            type={props.type}
            name={props.name}
            required={props.required}
            disabled={props.disabled}
            autocomplete={props.autocomplete}
            inputmode={props.inputmode}
            spellcheck={props.spellcheck}
            pattern={props.pattern}
            min={props.min}
            max={props.max}
            step={props.step}
            minlength={props.minlength}
            maxlength={props.maxlength}
            // a colour's value can't be empty
            value={props.value ?? (props.type === "color" ? "#000000" : "")}
            ref={(el) => {
              valid.ref(el);
              if (typeof props.ref === "function") props.ref(el);
            }}
            onInput={(event) => {
              props.setValue?.(event.currentTarget.value);
              valid.onInput(event);
            }}
            onChange={valid.onChange}
            onInvalid={valid.onInvalid}
            placeholder={props.placeholder}
            class={
              boxed()
                ? "grow min-w-0 h-full bg-transparent outline-none"
                : [
                    inputClass(valid.error()),
                    // a colour's swatch fills it, so it isn't padded, and every swatch is the same size
                    // as tall whatever the type, as some native pickers are a pixel taller
                    "h-10",
                    props.type === "color"
                      ? "w-16 cursor-pointer"
                      : "w-full px-4 py-2.25 text-sm/5",
                    props.class,
                  ]
            }
          />
        );
        return (
          <Show
            when={boxed()}
            fallback={
              props.type === "color" ? (
                // says it picks a colour: black or white, whichever is clearer on it
                <span class="relative inline-flex w-fit">
                  {input}
                  <span
                    aria-hidden="true"
                    style={{
                      color: `oklch(from ${props.value ?? "#000000"} clamp(0, (0.62 - l) * 1000, 1) 0 0)`,
                    }}
                    class="pointer-events-none absolute inset-0 flex items-center justify-center"
                  >
                    <Pipette class="size-4" />
                  </span>
                </span>
              ) : (
                input
              )
            }
          >
            {/* the box drawn around the input and what's beside it; a click anywhere types */}
            <div
              data-bone
              onClick={(event) =>
                event.target === event.currentTarget
                && event.currentTarget.querySelector("input")?.focus()
              }
              class={[
                inputClass(valid.error()),
                "flex items-center gap-2 h-10 w-full px-4 text-sm/5 cursor-text",
                // the input's focus, not a button's beside it, which draws its own
                "has-[input:focus-visible]:outline-2 has-[input:focus-visible]:-outline-offset-1 outline-fl-accent",
                props.class,
              ]}
            >
              {/* a small button is as far from the side as from the top and bottom, past the padding */}
              <Show when={prefix()}>
                <span class="shrink-0 flex items-center gap-2 text-fl-muted has-[button]:-ml-2.75">
                  {prefix()}
                </span>
              </Show>
              {input}
              <Show when={suffix()}>
                <span class="shrink-0 flex items-center gap-2 text-fl-muted has-[button]:-mr-2.75">
                  {suffix()}
                </span>
              </Show>
            </div>
          </Show>
        );
      }}
    </Field>
  );
}
