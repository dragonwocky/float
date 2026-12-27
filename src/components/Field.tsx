import { DangerCircleIcon } from "@solar-icons/solid-v2/bold/danger-circle";
import type { JSX } from "@solidjs/web";
import { createEffect, createSignal, createUniqueId, Show, type ParentProps } from "solid-js";

import { useLocale } from "../locale";
import type { Class } from "../types";

// what ties a control to its label, hint and error, spread onto it
type Control = {
  /** What its label is for. */
  id?: string;
  /** Its hint and error. */
  "aria-describedby"?: string;
  /** While it has an error. */
  "aria-invalid"?: "true";
};

// what every field takes for its label, hint and error, and spreads onto Field, so a new one is
// added here alone
type FieldProps = {
  /** What the control is for. */
  label: string;
  /** For screen readers only. */
  hideLabel?: boolean;
  /**
   * Says it can be left empty, with "Optional" after the label; mark the fewer of required and
   * optional fields.
   * @default false
   */
  optional?: boolean;
  /** How to fill it in. */
  hint?: string;
  /** What's wrong with it and how to fix it. */
  error?: string;
};

// a control's label above it, and its hint and error below it, which describe it. Input and
// the other fields are drawn in one; use it for a control of your own
export default function Field(
  props: FieldProps & {
    /**
     * Its control's, for one that's tied to it elsewhere too, e.g. a Select's; unique, unless
     * given.
     */
    id?: string;
    /** At the end of the label's line, e.g. a value or a count. */
    aside?: JSX.Element;
    /** On its wrapper. */
    class?: Class;
    /** The control, given `{ id, aria-describedby, aria-invalid }` to spread onto it. */
    children: (control: Control) => JSX.Element;
  },
) {
  const unique = createUniqueId(),
    id = () => props.id ?? unique,
    describedBy = () => described(id(), props),
    // getters, so they stay up to date once spread
    control: Control = {
      get id() {
        return id();
      },
      get "aria-describedby"() {
        return describedBy();
      },
      get "aria-invalid"() {
        return props.error ? "true" : undefined;
      },
    };
  return (
    <div class={props.class}>
      <div class="flex items-baseline justify-between gap-3">
        <Label for={id()} optional={props.optional} class={props.hideLabel && "sr-only"}>
          {props.label}
        </Label>
        {props.aside}
      </div>
      {props.children(control)}
      <Notes id={id()} hint={props.hint} error={props.error} />
    </div>
  );
}

// what describes a control: its hint and its error, both, as the hint's rules still apply once
// there's an error, e.g. a password's
const described = (id: string, props: { hint?: string; error?: string }) =>
  [props.hint && `${id}-hint`, props.error && `${id}-error`].filter(Boolean).join(" ") || undefined;

// a label beside its control, with its hint and error under it, as Field draws them under a field
function Beside(props: FieldProps & { id: string }) {
  return (
    <span class="flex flex-col gap-y-1.5">
      <span class={props.hideLabel && "sr-only"}>
        <span data-bone="text">{props.label}</span>
        <Show when={props.optional}>
          <Optional />
        </Show>
      </span>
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
    <label
      for={props.for}
      // browsers focus a label's input, but not an editable element, e.g. a RichEditor's
      onClick={() => {
        const control = typeof props.for === "string" && document.getElementById(props.for);
        if (control && control.isContentEditable) control.focus();
      }}
      class={["block text-sm font-medium text-fl-fg mb-3", props.class]}
    >
      <span data-bone="text">{props.children}</span>
      <Show when={props.optional}>
        <Optional />
      </Show>
    </label>
  );
}

// after a label, quieter than it; read with it, so it's said too
function Optional() {
  const words = useLocale();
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
      {/* its circle, 20 of Solar's 24, from the first line's baseline to its capitals' tops, in
          any font: the svg's bottom is on the baseline, then lowered past the circle's margin */}
      <DangerCircleIcon aria-hidden="true" class="shrink-0 size-[1.2cap] relative top-[0.1cap]" />
      <span>{props.children}</span>
    </p>
  );
}

// as a form's refused, each field wrong in it asks in turn, and the first is focused; a Select's is
// the button before the input that's checked
const focusInvalid = (el: HTMLElement) => {
  if (!document.activeElement?.matches(":invalid, [role=combobox]:has(+ :invalid)")) el.focus();
};

type Validated = HTMLInputElement | HTMLTextAreaElement;

// sets a field's value and checks it. what's wrong is shown once it's left or its form submitted, not
// while first typing; the caller's error wins
function validation(
  props: { error?: string; validate?: (value: string) => string | undefined },
  value: () => string | undefined,
) {
  const [found, setFound] = createSignal<string>();
  let $el: Validated | undefined,
    shown = false;
  const check = (el: Validated, validate: typeof props.validate) => {
    el.setCustomValidity(validate?.(el.value) ?? "");
    if (shown) setFound(el.validity.valid ? undefined : el.validationMessage);
  };
  // not set beside {...control}, which would write it over what's typed as its error changes
  createEffect(value, (given) => {
    if ($el) $el.value = given ?? "";
  });
  // also as the value is set from outside, or what validate reads changes, e.g. the names
  // already taken, so a form isn't submitted with one that's stale; worked out where it's tracked
  createEffect(
    // a field that keeps what's typed itself, without value, is checked as it's typed
    () => props.validate?.(value() ?? $el?.value ?? "") ?? "",
    (message) => {
      if (!$el) return;
      $el.setCustomValidity(message);
      if (shown) setFound($el.validity.valid ? undefined : $el.validationMessage);
    },
  );
  return {
    error: () => props.error ?? found(),
    ref: (el: Validated) => void ($el = el),
    onInput: (event: { currentTarget: Validated }) => check(event.currentTarget, props.validate),
    onChange: (event: { currentTarget: Validated }) => {
      shown = true;
      check(event.currentTarget, props.validate);
    },
    // shown under it, in place of the browser's bubble; the first is focused, as it would be
    onInvalid: (event: Event & { currentTarget: Validated }) => {
      event.preventDefault();
      shown = true;
      check(event.currentTarget, props.validate);
      focusInvalid(event.currentTarget);
    },
  };
}

export {
  Beside,
  described,
  focusInvalid,
  Label,
  Notes,
  Optional,
  validation,
  type Control,
  type FieldProps,
};
