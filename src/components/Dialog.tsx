import type { JSX } from "@solidjs/web";
import { createUniqueId, Show, type ParentProps } from "solid-js";

import { useLocale } from "../locale";
import type { Class } from "../types";
import Dismiss from "./Dismiss";
import Form from "./Form";
import Heading from "./Heading";
import Modal from "./Modal";
import ScrollArea from "./ScrollArea";
import Stack from "./Stack";
import Text from "./Text";

// a Modal of a Form; one that can't be dismissed is an alert dialog, as it needs a choice
export default function Dialog(
  props: ParentProps<{
    /** Its fields. */
    children?: JSX.Element;
    /** Whether it's shown. */
    open: boolean;
    /** Its heading, and what it's announced as, e.g. "Rename document". */
    title: string;
    /** Under its title: what follows from it, e.g. what can't be undone. */
    description?: JSX.Element;
    /**
     * Called on Escape, a click outside, its close button, cancelling, or a submit that's done. Set
     * `open` to false here.
     */
    onClose: JSX.EventHandler<HTMLDialogElement, Event>;
    /** As a Form's: returns, or resolves to, something truthy when it's done. */
    onSubmit?: (event: SubmitEvent) => unknown;
    /** Its buttons: a submit Button, and a `type="reset"` one to cancel. */
    actions?: JSX.Element;
    /** 672px wide, rather than 512px, for what's too wide for a form, e.g. a table. */
    size?: "large";
    /**
     * False, e.g. where an action must be chosen, it has no close button, and a click outside or
     * Escape doesn't close it: only its actions do. It's then announced as an alert dialog.
     * @default true
     */
    dismissable?: boolean;
    /** On its panel. */
    class?: Class;
  }>,
) {
  const words = useLocale();
  const id = createUniqueId();
  return (
    <Modal
      open={props.open}
      label={props.title}
      labelledBy={`${id}-title`}
      describedBy={props.description ? `${id}-description` : undefined}
      role={props.dismissable === false ? "alertdialog" : undefined}
      onClose={props.onClose}
      dismissable={props.dismissable}
      class={[
        // a container, so Stacks in it can break on its width, which it has from the window
        "@container w-full",
        props.size === "large" ? "max-w-2xl" : "max-w-lg",
        props.class,
      ]}
    >
      <ScrollArea class="min-h-0 rounded-[inherit]">
        <Form onSubmit={props.onSubmit} actions={props.actions}>
          <Stack gap="default">
            {/* clear of the close button */}
            <Heading id={`${id}-title`} level={2} class={props.dismissable !== false && "pr-10"}>
              {props.title}
            </Heading>
            <Show when={props.description}>
              {(description) => (
                <div id={`${id}-description`}>
                  <Text tone="muted">{description()}</Text>
                </div>
              )}
            </Show>
          </Stack>
          {props.children}
        </Form>
      </ScrollArea>
      <Show when={props.dismissable !== false}>
        {/* after the form, so opening focuses its first field. centred on the title, which Stack
          trims to its capitals, so a cap of its font tall; at the form's edge. closing the
          dialog calls onClose */}
        <Dismiss
          label={words.close}
          onClick={(event) => event.currentTarget.closest("dialog")?.close()}
          trimmed
          class="absolute top-6 right-6 font-display text-xl"
        />
      </Show>
    </Modal>
  );
}
