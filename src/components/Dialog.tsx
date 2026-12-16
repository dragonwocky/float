import X from "@lucide/solid/icons/x";
import type { JSX } from "@solidjs/web";
import { createUniqueId, Show, type ParentProps } from "solid-js";

import { useLocale } from "../locale";
import type { Class } from "../types";
import Button from "./Button";
import Form from "./Form";
import Heading from "./Heading";
import Icon from "./Icon";
import Modal from "./Modal";
import ScrollArea from "./ScrollArea";
import Stack from "./Stack";
import Text from "./Text";

// a Modal of a Form: its title, what it's for, its fields, and its actions; named and described
// by its title and description. one that can't be dismissed is an alert dialog, as it asks for
// a choice before going on
export default function Dialog(
  props: ParentProps<{
    open: boolean;
    title: string;
    description?: JSX.Element;
    onClose: JSX.EventHandler<HTMLDialogElement, Event>;
    onSubmit?: (event: SubmitEvent) => unknown;
    actions?: JSX.Element;
    // large, for what's too wide for a form's width, e.g. a table
    size?: "large";
    // false, e.g. where an action must be chosen, it has no close button, and a click outside
    // or Escape doesn't close it: only its actions do
    dismissable?: boolean;
    // on its panel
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
        <span class="absolute top-6 right-6 flex items-center h-[1cap] font-display text-xl">
          <Button
            size="small"
            label={words.close}
            onClick={(event) => event.currentTarget.closest("dialog")?.close()}
          >
            <Icon>
              <X />
            </Icon>
          </Button>
        </span>
      </Show>
    </Modal>
  );
}
