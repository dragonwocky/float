import { CalendarIcon } from "@solar-icons/solid-v2/bold/calendar";
import { AltArrowDownIcon } from "@solar-icons/solid-v2/linear/alt-arrow-down";
import { createUniqueId, omit, type ParentProps, Show } from "solid-js";

import { togglePopover } from "../calendar";
import { disabledBacking, fieldInset, inputClass } from "../styles";
import type { Class } from "../types";
import Clear from "./Clear";
import Field, { type FieldProps } from "./Field";
import Icon from "./Icon";
import { Panel } from "./Popover";

// DateInput and DateRangeInput's field: a button showing what's chosen, which opens the calendar below it
export default function DatePopup(
  props: ParentProps<
    FieldProps & {
      class?: Class;
      // what's chosen, as words
      text: string;
      clearLabel: string;
      // given when something's chosen
      onClear?: () => void;
      onToggle?: (open: boolean) => void;
      popover: (el: HTMLElement) => void;
    }
  >,
) {
  const id = createUniqueId();
  let $trigger: HTMLButtonElement | undefined, $popover: HTMLElement | undefined;
  return (
    <>
      <Field {...omit(props, "children")}>
        {(control) => (
          <div class={["relative", disabledBacking]}>
            <button
              {...control}
              ref={(el) => ($trigger = el)}
              type="button"
              // a field's box, drawn bare in an editor's row
              data-field
              aria-haspopup="dialog"
              aria-expanded="false"
              commandfor={`${id}-calendar`}
              command="toggle-popover"
              onClick={() => togglePopover($popover)}
              class={[
                inputClass(props.error),
                "flex items-center gap-2 w-full h-10 text-sm/5 text-left cursor-pointer",
                fieldInset,
                props.onClear && "pr-9",
                "aria-expanded:bg-[color-mix(in_srgb,var(--color-fl-fg)_10%,var(--fl-ground,var(--fl-canvas)))]",
              ]}
            >
              <Icon>
                <CalendarIcon />
              </Icon>
              <span class="grow min-w-0 truncate">{props.text}</span>
              <Show when={!props.onClear}>
                <AltArrowDownIcon aria-hidden="true" class="size-4 shrink-0 text-fl-subtle" />
              </Show>
            </button>
            <Show when={props.onClear}>
              {(clear) => <Clear label={props.clearLabel} onClick={clear()} />}
            </Show>
          </div>
        )}
      </Field>
      {/* straight after its trigger, so it's read next */}
      <Panel
        ref={(el) => {
          $popover = el;
          props.popover(el);
        }}
        id={`${id}-calendar`}
        trigger={() => $trigger}
        role="dialog"
        aria-label={props.label}
        onToggle={props.onToggle}
        class="w-72 p-4"
      >
        {props.children}
      </Panel>
    </>
  );
}
