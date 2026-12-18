import type { JSX } from "@solidjs/web";
import { createSignal, type ParentProps } from "solid-js";

import type { Class } from "../types";
import Stack from "./Stack";

export default function Form(
  props: ParentProps<{
    /** Its fields. */
    children?: JSX.Element;
    /**
     * Its buttons: a submit Button, and any others with `type="button"`, or `"reset"`, which clears
     * it and closes the Dialog or Modal it's in, e.g. to cancel.
     */
    actions?: JSX.Element;
    /**
     * Saves it. Returns, or resolves to, something truthy when it's done, which closes the Dialog
     * or Modal it's in and resets it.
     */
    onSubmit?: (event: SubmitEvent) => unknown;
    /** On its `<form>`. */
    class?: Class;
  }>,
) {
  let $form: HTMLFormElement | undefined;
  const [submitting, setSubmitting] = createSignal(false);
  return (
    <form
      method="dialog"
      // what a table in it runs edge to edge across, on a Dialog or card
      data-bleed
      aria-busy={submitting() ? "true" : undefined}
      class={[
        // the same in a Dialog as on a Surface, so a Dialog is only a Form in a Modal
        "[--fl-bleed:--spacing(6)]",
        props.class,
      ]}
      ref={(el) => ($form = el)}
      // a reset button cancels: it closes the Dialog or Modal it's in, as a submit that's done does
      onReset={(event) => event.currentTarget.closest("dialog")?.close()}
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
      {/* a table last in it, with no actions, hint or error under it, runs to its bottom edge, whose
          line it shares */}
      <Stack
        gap="group"
        class={[
          "p-(--fl-bleed)",
          !props.actions && [
            "in-[.surface]:[&>:last-child:not(:has(>[data-note],>[aria-live]>[data-note])):has(.bleed)]:-mb-(--fl-bleed)",
            "in-[.surface]:[&>:last-child:not(:has(>[data-note],>[aria-live]>[data-note]))_:is(.bleed.surface,.bleed>.surface)]:border-b-0",
            // and its corners, so its focus outline isn't cut off by them
            "[--fl-foot:var(--fl-inner)] in-[.surface]:[&>:last-child:not(:has(>[data-note],>[aria-live]>[data-note]))_:is(.bleed.surface,.bleed>.surface)]:rounded-b-(--fl-foot)",
          ],
        ]}
      >
        {props.children}
      </Stack>
      {props.actions && (
        <div
          inert={submitting()}
          class={[
            // on its panel, under its fields
            "flex justify-end gap-2 px-(--fl-bleed) pb-(--fl-bleed)",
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
