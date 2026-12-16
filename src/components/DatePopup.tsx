import CalendarDays from "@lucide/solid/icons/calendar-days";
import ChevronDown from "@lucide/solid/icons/chevron-down";
import { createUniqueId, omit, type ParentProps, Show } from "solid-js";

import { togglePopover } from "../calendar";
import { markSide } from "../origin";
import { dangerEdge, neutralFill, popupMotion, surfaceClass } from "../styles";
import type { Class } from "../types";
import Clear from "./Clear";
import Field, { type FieldProps } from "./Field";
import Icon from "./Icon";

// Date and DateRange's field: a button showing what's chosen, which opens the calendar below it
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
      popover: (el: HTMLDivElement) => void;
    }
  >,
) {
  const id = createUniqueId();
  let $trigger: HTMLButtonElement | undefined, $popover: HTMLDivElement | undefined;
  return (
    <>
      <Field {...omit(props, "children")}>
        {(control) => (
          <div class="relative">
            <button
              {...control}
              ref={(el) => ($trigger = el)}
              type="button"
              aria-haspopup="dialog"
              aria-expanded="false"
              commandfor={`${id}-calendar`}
              command="toggle-popover"
              onClick={() => togglePopover($popover)}
              class={[
                "flex items-center gap-2 w-full h-10 pl-4 rounded-md border",
                props.error ? dangerEdge : "border-fl-border",
                props.onClear ? "pr-9" : "pr-4",
                "text-sm/5 text-left cursor-pointer",
                neutralFill,
                "focus-visible:-outline-offset-1 aria-expanded:bg-fl-selected",
              ]}
            >
              <Icon>
                <CalendarDays />
              </Icon>
              <span class="grow min-w-0 truncate">{props.text}</span>
              <Show when={!props.onClear}>
                <ChevronDown aria-hidden="true" class="size-4 shrink-0 text-fl-subtle" />
              </Show>
            </button>
            <Show when={props.onClear}>
              {(clear) => <Clear label={props.clearLabel} onClick={clear()} />}
            </Show>
          </div>
        )}
      </Field>
      {/* straight after its trigger, so it's read next */}
      <div
        ref={(el) => {
          $popover = el;
          props.popover(el);
          markSide(el, () => $trigger);
        }}
        id={`${id}-calendar`}
        popover="auto"
        role="dialog"
        aria-label={props.label}
        onToggle={(event) => {
          const open = (event as ToggleEvent).newState === "open";
          $trigger?.setAttribute("aria-expanded", `${open}`);
          props.onToggle?.(open);
        }}
        class={[
          surfaceClass({ overlay: true }),
          "inset-auto m-0 my-1 w-72 p-4",
          "[position-area:block-end_span-inline-end] [position-try-fallbacks:flip-block,flip-inline,flip-block_flip-inline]",
          popupMotion,
        ]}
      >
        {props.children}
      </div>
    </>
  );
}
