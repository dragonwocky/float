import { HashtagIcon } from "@solar-icons/solid-v2/bold/hashtag";
import { LinkRoundIcon } from "@solar-icons/solid-v2/bold/link-round";
import { PipetteIcon } from "@solar-icons/solid-v2/bold/pipette";
import type { JSX } from "@solidjs/web";
import { children, omit, Show } from "solid-js";

import { fieldInset, inputClass } from "../styles";
import type { Class } from "../types";
import Field, { type FieldProps, validation } from "./Field";
import Icon from "./Icon";

type Input = JSX.InputHTMLAttributes<HTMLInputElement>;
// an <input>'s own attributes it passes on; the browser checks pattern to maxlength, and shows
// its error
type Native = {
  /** Submitted with its form. */
  name?: Input["name"];
  /** Must be filled in; checked by the browser. */
  required?: Input["required"];
  /** Fades it to half. */
  disabled?: Input["disabled"];
  /** What browsers can fill it with, e.g. "email". */
  autocomplete?: Input["autocomplete"];
  /** The keyboard on touch screens, e.g. "numeric". */
  inputmode?: Input["inputmode"];
  /** Whether the browser checks its spelling. */
  spellcheck?: Input["spellcheck"];
  /** A regular expression the value must match. */
  pattern?: Input["pattern"];
  /** The lowest value, for number, date and time types. */
  min?: Input["min"];
  /** The highest value, for number, date and time types. */
  max?: Input["max"];
  /** What the value moves by, for number, date and time types. */
  step?: Input["step"];
  /** The fewest characters it takes. */
  minlength?: Input["minlength"];
  /** The most characters it takes. */
  maxlength?: Input["maxlength"];
};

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
  url: () => <LinkRoundIcon />,
  number: () => <HashtagIcon />,
};

// a number's stepper, too small to press; the arrow keys still step it
const noStepper =
  "[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none";

export default function Input(
  props: Native
    & FieldProps & {
      /**
       * What's typed, which picks the keyboard on touch screens and how it's checked. A number has
       * no stepper; the arrow keys step it, by `step`. For a checkbox or radio, use Checkbox or
       * Radios; for a search, use Search, which names it as one.
       * @default "text"
       */
      type?: Type;
      /** An example value. Not instructions, which vanish as you type. */
      placeholder?: string;
      /**
       * What's wrong with a value, or nothing. Checked with the browser's own checks, e.g.
       * `required` or `pattern`, and shown once it's been left or its form submitted; `error` is
       * shown over it.
       */
      validate?: (value: string) => string | undefined;
      /**
       * In the box, before what's typed, e.g. a currency or a Spinner. A url or a number has its
       * icon there, a link or a #, unless it's given one.
       */
      prefix?: JSX.Element;
      /** In the box, after what's typed, e.g. a unit, a Spinner or a small Button. */
      suffix?: JSX.Element;
      /** What's in it. */
      value?: string;
      /** Called as it's typed into. */
      setValue?: (value: string) => void;
      /** The `<input>`. */
      ref?: JSX.Ref<HTMLInputElement>;
      /** On the `<input>`, or the box around it with a prefix or suffix. */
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
            // a field's box, drawn bare in an editor's row
            data-field={boxed() ? undefined : ""}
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
                    "grow min-w-0 h-full bg-transparent outline-none placeholder:text-fl-subtle",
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
              data-field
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
