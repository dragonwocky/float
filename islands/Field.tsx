import type { JSX } from "@solidjs/web";
import { createEffect, createSignal, createUniqueId, Show, type ParentProps } from "solid-js";

import type { Class } from "../types";

// what ties a control to its label, hint and error, spread onto it. a group's controls are
// described by the group, so they're given no id
type Control = { id?: string; "aria-describedby"?: string; "aria-invalid"?: "true" };

// a control's label above it, and its hint and error below it, which describe it. Input and
// the other fields are drawn in one; use it for a control of your own
export default function Field(props: {
  label: string;
  // for a field whose purpose is clear from where it sits
  hideLabel?: boolean;
  // how to fill it in, under it until there's an error
  hint?: string;
  error?: string;
  // at the end of the label's line, e.g. a Slider's value; not in a group
  aside?: JSX.Element;
  // several controls, e.g. radios, named by a <legend> in a <fieldset>
  group?: boolean;
  // disables a group's controls, as a disabled <fieldset> does
  disabled?: boolean;
  class?: Class;
  children: (control: Control) => JSX.Element;
}) {
  const id = createUniqueId(),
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
            <Label for={id} class={props.hideLabel && "sr-only"}>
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
        <legend class={["mb-3 text-xs font-medium text-sp-fg", props.hideLabel && "sr-only"]}>
          <span data-bone="text">{props.label}</span>
        </legend>
        {props.children(control)}
        <Notes id={id} hint={props.hint} error={props.error} />
      </fieldset>
    </Show>
  );
}

// what describes a control with its label beside it
const described = (id: string, props: { hint?: string; error?: string }) =>
  props.error ? `${id}-error` : props.hint ? `${id}-hint` : undefined;

// a label beside its control, with its hint or error under it, as Field draws them under a field
function Beside(props: ParentProps<{ id: string; hint?: string; error?: string }>) {
  return (
    <span class="flex flex-col gap-y-1.5">
      {props.children}
      <Show when={props.hint && !props.error}>
        <span id={`${props.id}-hint`} class="text-xs text-sp-muted">
          {props.hint}
        </span>
      </Show>
      {/* always there, so an error that appears is announced */}
      <span aria-live="polite" class="empty:hidden">
        <Show when={props.error}>
          <span id={`${props.id}-error`} class="text-xs text-sp-danger">
            {props.error}
          </span>
        </Show>
      </span>
    </span>
  );
}

// a field's hint, or its error in its place, under it; for a control that lays out its own label
function Notes(props: { id: string; hint?: string; error?: string }) {
  return (
    <>
      <Show when={props.hint && !props.error}>
        <p id={`${props.id}-hint`} data-note class="mt-1.5 text-xs text-sp-muted">
          {props.hint}
        </p>
      </Show>
      {/* always there, so an error that appears is announced */}
      <div aria-live="polite">
        <Show when={props.error}>
          <p id={`${props.id}-error`} data-note class="mt-1.5 text-xs text-sp-danger">
            {props.error}
          </p>
        </Show>
      </div>
    </>
  );
}

// a field's label, above it; Select draws its own field around one
function Label(
  props: ParentProps<{
    for: JSX.LabelHTMLAttributes<HTMLLabelElement>["for"];
    class?: Class;
  }>,
) {
  return (
    <label for={props.for} class={["block text-xs font-medium text-sp-fg mb-3", props.class]}>
      <span data-bone="text">{props.children}</span>
    </label>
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

export { Beside, described, Label, Notes, validation, type Control };
