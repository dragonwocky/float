import CalendarDays from "@lucide/solid/icons/calendar-days";
import ChevronDown from "@lucide/solid/icons/chevron-down";
import { createUniqueId, type ParentProps, Show } from "solid-js";

import { togglePopover } from "../calendar";
import { markSide } from "../origin";
import { popupMotion, surfaceClass } from "../styles";
import type { Class } from "../types";
import Clear from "./Clear";
import Field from "./Field";
import Icon from "./Icon";

// Date and DateRange's field: a button showing what's chosen, which opens the calendar below it
export default function DatePopup(
  props: ParentProps<{
    label: string;
    hideLabel?: boolean;
    class?: Class;
    // what's chosen, as words
    text: string;
    clearLabel: string;
    // given when something's chosen
    onClear?: () => void;
    onToggle?: (open: boolean) => void;
    popover: (el: HTMLDivElement) => void;
  }>,
) {
  const id = createUniqueId();
  let $trigger: HTMLButtonElement | undefined, $popover: HTMLDivElement | undefined;
  return (
    <>
      <Field label={props.label} hideLabel={props.hideLabel} class={props.class}>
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
                "flex items-center gap-2 w-full h-8 pl-3 rounded-md border border-fl-border",
                props.onClear ? "pr-9" : "pr-3",
                "bg-fl-raised dark:bg-transparent text-sm/5 text-left cursor-pointer",
                "not-disabled:hover:bg-fl-hover focus-visible:-outline-offset-1 aria-expanded:bg-fl-selected",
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
