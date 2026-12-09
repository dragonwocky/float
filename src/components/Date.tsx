import CalendarDays from "@lucide/solid/icons/calendar-days";
import ChevronDown from "@lucide/solid/icons/chevron-down";
import X from "@lucide/solid/icons/x";
import { createSignal, createUniqueId, Show } from "solid-js";

import { fullDate, iso, label, monthStart, parse, today, togglePopover } from "../calendar";
import { markSide } from "../origin";
import { popupMotion, surfaceClass } from "../styles";
import type { Class } from "../types";
import Action from "./Action";
import Calendar from "./Calendar";
import Field from "./Field";
import Icon from "./Icon";

// a field that opens a calendar to choose one day
export default function DateField(props: {
  label: string;
  value?: string;
  setValue: (value: string | undefined) => void;
  class?: Class;
}) {
  const id = createUniqueId(),
    [month, setMonth] = createSignal(monthStart(props.value ? parse(props.value) : new Date())),
    has = () => !!props.value,
    clear = () => props.setValue(undefined),
    pick = (date: Date) => {
      props.setValue(iso(date));
      $popover?.hidePopover();
    };
  let $trigger: HTMLButtonElement | undefined, $popover: HTMLDivElement | undefined;
  return (
    <>
      <Field label={props.label} class={props.class}>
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
                has() ? "pr-9" : "pr-3",
                "bg-fl-raised dark:bg-transparent text-sm/5 text-left cursor-pointer",
                "not-disabled:hover:bg-fl-hover focus-visible:-outline-offset-1 aria-expanded:bg-fl-selected",
              ]}
            >
              <Icon>
                <CalendarDays />
              </Icon>
              <span class="grow min-w-0 truncate">
                {props.value ? label.format(parse(props.value)) : "Any date"}
              </span>
              <Show when={!has()}>
                <ChevronDown aria-hidden="true" class="size-4 shrink-0 text-fl-subtle" />
              </Show>
            </button>
            <Show when={has()}>
              <Action
                label="Clear date"
                onClick={clear}
                class="absolute right-1 top-1/2 -translate-y-1/2"
              >
                <Icon>
                  <X />
                </Icon>
              </Action>
            </Show>
          </div>
        )}
      </Field>
      {/* straight after its trigger, so it's read next */}
      <div
        ref={(el) => {
          $popover = el;
          markSide(el, () => $trigger);
        }}
        id={`${id}-calendar`}
        popover="auto"
        role="dialog"
        aria-label={props.label}
        onToggle={(event) => {
          const open = (event as ToggleEvent).newState === "open";
          $trigger?.setAttribute("aria-expanded", `${open}`);
          if (open) setMonth(monthStart(props.value ? parse(props.value) : new Date()));
        }}
        class={[
          surfaceClass({ overlay: true }),
          "inset-auto m-0 my-1 w-72 p-4",
          "[position-area:block-end_span-inline-end] [position-try-fallbacks:flip-block,flip-inline,flip-block_flip-inline]",
          popupMotion,
        ]}
      >
        <Calendar month={month()} setMonth={setMonth}>
          {(date) => (
            <button
              type="button"
              aria-label={fullDate.format(date)}
              aria-pressed={iso(date) === props.value ? "true" : "false"}
              aria-current={iso(date) === today ? "date" : undefined}
              onClick={() => pick(date)}
              class={[
                "flex items-center justify-center aspect-square rounded-md text-sm tabular-nums cursor-pointer",
                "focus-visible:-outline-offset-2",
                iso(date) === props.value
                  ? "bg-fl-accent text-fl-on font-medium"
                  : ["hover:bg-fl-hover", iso(date) === today && "ring-1 ring-fl-accent"],
              ]}
            >
              {date.getDate()}
            </button>
          )}
        </Calendar>
      </div>
    </>
  );
}
