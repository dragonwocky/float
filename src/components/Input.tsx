import { HashtagIcon } from "@solar-icons/solid-v2/bold/hashtag";
import { LinkIcon } from "@solar-icons/solid-v2/bold/link";
import { PipetteIcon } from "@solar-icons/solid-v2/bold/pipette";
import type { JSX } from "@solidjs/web";
import { children, omit, Show } from "solid-js";

import { fieldInset, inputClass } from "../styles";
import type { Class } from "../types";
import Field, { type FieldProps, validation } from "./Field";
import Icon from "./Icon";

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

// what's typed, shown at its start, unless it's given a prefix
const typeIcons: Partial<Record<Type, () => JSX.Element>> = {
  url: () => <LinkIcon />,
  number: () => <HashtagIcon />,
};

// a number's stepper, too small to press; the arrow keys still step it
const noStepper =
  "[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none";

export default function Input(
  props: Native
    & FieldProps & {
      type?: Type;
      // an example of what to type, not instructions, which go in the label
      placeholder?: string;
      // what's wrong with a value, checked with the browser's own checks, e.g. required or pattern
      validate?: (value: string) => string | undefined;
      // in the box, before and after what's typed, e.g. a currency, a unit, a Spinner or a small
      // Button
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
    prefix = children(() => {
      const icon = props.type && typeIcons[props.type];
      return props.prefix ?? (icon && <Icon>{icon()}</Icon>);
    }),
    suffix = children(() => props.suffix),
    boxed = () => !!(prefix() || suffix());
  return (
    <Field {...omit(props, "class", "disabled")} error={valid.error()}>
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
                ? [
                    "grow min-w-0 h-full bg-transparent outline-none",
                    props.type === "number" && noStepper,
                  ]
                : [
                    inputClass(valid.error()),
                    // a colour's swatch fills it, so it isn't padded, and every swatch is the same size
                    // as tall whatever the type, as some native pickers are a pixel taller
                    "h-10",
                    props.type === "color"
                      ? "w-16 cursor-pointer"
                      : ["w-full py-2.25 text-sm/5", fieldInset],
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
                    <PipetteIcon class="size-4" />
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
                "flex items-center gap-2 h-10 w-full text-sm/5 cursor-text",
                fieldInset,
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
