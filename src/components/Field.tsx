import CircleExclamationPoint from "@lucide/solid/icons/circle-exclamation-point";
import type { JSX } from "@solidjs/web";
import { createEffect, createSignal, createUniqueId, Show, type ParentProps } from "solid-js";

import { useStrings } from "../strings";
import type { Class } from "../types";

// what ties a control to its label, hint and error, spread onto it. a group's controls are
// described by the group, so they're given no id
type Control = { id?: string; "aria-describedby"?: string; "aria-invalid"?: "true" };

// what every field takes for its label, hint and error, and spreads onto Field, so a new one is
// added here alone
type FieldProps = {
  label: string;
  // for a field whose purpose is clear from where it sits
  hideLabel?: boolean;
  // says it can be left empty, after the label
  optional?: boolean;
  // how to fill it in, under it, kept with an error
  hint?: string;
  error?: string;
};

// a control's label above it, and its hint and error below it, which describe it. Input and
// the other fields are drawn in one; use it for a control of your own
export default function Field(
  props: FieldProps & {
    // its control's, for one that's tied to it elsewhere too, e.g. a Select's; unique, unless given
    id?: string;
    // at the end of the label's line, e.g. a Slider's value; not in a group
    aside?: JSX.Element;
    // several controls, e.g. radios, named by a <legend> in a <fieldset>
    group?: boolean;
    // disables a group's controls, as a disabled <fieldset> does
    disabled?: boolean;
    class?: Class;
    children: (control: Control) => JSX.Element;
  },
) {
  const id = props.id ?? createUniqueId(),
    describedBy = () => described(id, props),
    // getters, so they stay up to date once spread
    control: Control = {
      get id() {
        return props.group ? undefined : id;
      },
      get "aria-describedby"() {
        return props.group ? undefined : describedBy();
      },
      get "aria-invalid"() {
        return props.error ? "true" : undefined;
      },
    };
  return (
    <Show
      when={props.group}
      fallback={
        <div class={props.class}>
          <div class="flex items-baseline justify-between gap-3">
            <Label for={id} optional={props.optional} class={props.hideLabel && "sr-only"}>
              {props.label}
            </Label>
            {props.aside}
          </div>
          {props.children(control)}
          <Notes id={id} hint={props.hint} error={props.error} />
        </div>
      }
    >
      <fieldset aria-describedby={describedBy()} disabled={props.disabled} class={props.class}>
        {/* as a Label; the fieldset's first child, so it names the group */}
        <legend class={["mb-3 text-sm font-medium text-fl-fg", props.hideLabel && "sr-only"]}>
          <span data-bone="text">{props.label}</span>
          <Show when={props.optional}>
            <Optional />
          </Show>
        </legend>
        {props.children(control)}
        <Notes id={id} hint={props.hint} error={props.error} />
      </fieldset>
    </Show>
  );
}

// what describes a control: its hint and its error, both, as the hint's rules still apply once
// there's an error, e.g. a password's
const described = (id: string, props: { hint?: string; error?: string }) =>
  [props.hint && `${id}-hint`, props.error && `${id}-error`].filter(Boolean).join(" ") || undefined;

// a label beside its control, with its hint and error under it, as Field draws them under a field
function Beside(props: ParentProps<{ id: string; hint?: string; error?: string }>) {
  return (
    <span class="flex flex-col gap-y-1.5">
      {props.children}
      <Show when={props.hint}>
        <span id={`${props.id}-hint`} class="text-sm text-fl-muted">
          {props.hint}
        </span>
      </Show>
      {/* always there, so an error that appears is announced */}
      <span aria-live="polite" class="empty:hidden">
        <Show when={props.error}>
          <Error id={props.id}>{props.error}</Error>
        </Show>
      </span>
    </span>
  );
}

// a field's hint, and its error under that; for a control that lays out its own label
function Notes(props: { id: string; hint?: string; error?: string }) {
  return (
    <>
      <Show when={props.hint}>
        <p id={`${props.id}-hint`} data-note class="mt-1.5 text-sm text-fl-muted">
          {props.hint}
        </p>
      </Show>
      {/* always there, so an error that appears is announced */}
      <div aria-live="polite">
        <Show when={props.error}>
          <Error id={props.id} class="mt-1.5">
            {props.error}
          </Error>
        </Show>
      </div>
    </>
  );
}

// a field's label, above it; Select draws its own field around one
function Label(
  props: ParentProps<{
    for: JSX.LabelHTMLAttributes<HTMLLabelElement>["for"];
    optional?: boolean;
    class?: Class;
  }>,
) {
  return (
    <label for={props.for} class={["block text-sm font-medium text-fl-fg mb-3", props.class]}>
      <span data-bone="text">{props.children}</span>
      <Show when={props.optional}>
        <Optional />
      </Show>
    </label>
  );
}

// after a label, quieter than it; read with it, so it's said too
function Optional() {
  const words = useStrings();
  return <span class="ml-1.5 font-normal text-fl-subtle">{words.optional}</span>;
}

// a field's error, marked with an icon so it isn't told by its colour alone
function Error(props: ParentProps<{ id: string; class?: Class }>) {
  return (
    <p
      id={`${props.id}-error`}
      data-note
      class={["flex items-baseline gap-1.5 text-sm text-fl-danger", props.class]}
    >
      {/* its circle, 20 of lucide's 24, from the first line's baseline to its capitals' tops, in
          any font: the svg's bottom is on the baseline, then lowered past the circle's margin */}
      <CircleExclamationPoint
        aria-hidden="true"
        class="shrink-0 size-[1.2cap] relative top-[0.1cap]"
      />
      <span>{props.children}</span>
    </p>
  );
}

type Validated = HTMLInputElement | HTMLTextAreaElement;

// a control's own error: the browser's checks, e.g. required or pattern, then validate's. shown
// once it's changed and left, or its form is submitted, then kept up to date as it's typed in;
// an error given by the caller is shown over it
function validation(
  props: { error?: string; validate?: (value: string) => string | undefined },
  value: () => string | undefined,
) {
  const [found, setFound] = createSignal<string>();
  let $el: Validated | undefined,
    shown = false;
  const check = (el: Validated) => {
    el.setCustomValidity(props.validate?.(el.value) ?? "");
    if (shown) setFound(el.validity.valid ? undefined : el.validationMessage);
  };
  // also as the value is set from outside, so a form isn't submitted with one that's stale
  createEffect(
    () => [value(), props.validate] as const,
    () => void ($el && check($el)),
  );
  return {
    error: () => props.error ?? found(),
    ref: (el: Validated) => void ($el = el),
    onInput: (event: { currentTarget: Validated }) => check(event.currentTarget),
    onChange: (event: { currentTarget: Validated }) => {
      shown = true;
      check(event.currentTarget);
    },
    // shown under it, in place of the browser's bubble; the first is focused, as it would be
    onInvalid: (event: Event & { currentTarget: Validated }) => {
      event.preventDefault();
      shown = true;
      check(event.currentTarget);
      if (!document.activeElement?.matches(":invalid")) event.currentTarget.focus();
    },
  };
}

export { Beside, described, Label, Notes, validation, type Control, type FieldProps };
