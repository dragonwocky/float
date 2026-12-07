import type { JSX } from "@solidjs/web";
import { createSignal, type ParentProps } from "solid-js";

import type { Class } from "../types";
import Stack from "./Stack";

export default function Form(
  props: ParentProps<{
    actions?: JSX.Element;
    onSubmit?: (event: SubmitEvent) => unknown;
    class?: Class;
  }>,
) {
  let $form: HTMLFormElement | undefined;
  const [submitting, setSubmitting] = createSignal(false);
  return (
    <form
      method="dialog"
      aria-busy={submitting() ? "true" : undefined}
      class={props.class}
      ref={(el) => ($form = el)}
      onSubmit={async (event) => {
        setSubmitting(true);
        event.preventDefault();
        let done = false;
        try {
          done = !!(await props.onSubmit?.(event));
        } finally {
          // a handler that throws leaves the form as it was, to try again
          if (!done) setSubmitting(false);
        }
        if (!done) return;
        if ($form && document.contains($form)) $form.submit();
        setTimeout(() => {
          $form?.reset();
          setSubmitting(false);
        }, 150);
      }}
    >
      {/* its fields and text are groups of their own */}
      <Stack gap="group" class="p-6">
        {props.children}
      </Stack>
      {props.actions && (
        <div
          inert={submitting()}
          class={[
            "p-3 flex justify-end gap-2 border-t rounded-b-(--sp-inner)",
            "bg-sp-surface border-sp-border",
            // the buttons pulse, rather than the footer behind them
            submitting() && "motion-safe:*:animate-pulse",
          ]}
        >
          {props.actions}
        </div>
      )}
    </form>
  );
}
