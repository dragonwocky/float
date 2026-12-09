import CalendarDays from "@lucide/solid/icons/calendar-days";
import ChevronDown from "@lucide/solid/icons/chevron-down";
import X from "@lucide/solid/icons/x";
import { createMemo, createSignal, createUniqueId, Show } from "solid-js";

import {
  fullDate,
  iso,
  label,
  monthDays,
  monthStart,
  parse,
  today,
  togglePopover,
} from "../calendar";
import { markSide } from "../origin";
import { popupMotion, surfaceClass } from "../styles";
import type { Class } from "../types";
import Action from "./Action";
import Calendar from "./Calendar";
import Field from "./Field";
import Icon from "./Icon";

// a field that opens a calendar to choose a range: the first day, then the last
export default function DateRange(props: {
  label: string;
  hideLabel?: boolean;
  from?: string;
  to?: string;
  // both are given, so the range is kept by the caller
  setFrom: (from: string | undefined) => void;
  setTo: (to: string | undefined) => void;
  class?: Class;
}) {
  const id = createUniqueId(),
    [month, setMonth] = createSignal(monthStart(props.from ? parse(props.from) : new Date())),
    [hovered, setHovered] = createSignal<string>(),
    days = createMemo(() => monthDays(month())),
    has = () => !!(props.from || props.to),
    clear = () => {
      props.setFrom(undefined);
      props.setTo(undefined);
    },
    range = () => {
      const { from, to } = props;
      if (!from && !to) return "Any date";
      if (from && !to) return label.format(parse(from));
      if (!from && to) return label.format(parse(to));
      if (from === to) return label.format(parse(from!));
      return `${label.format(parse(from!))} – ${label.format(parse(to!))}`;
    },
    selected = (date: Date) => iso(date) === props.from || iso(date) === props.to,
    // the end the pointer would pick, before it's pressed
    preview = (date: Date) => !!props.from && !props.to && iso(date) === hovered(),
    // between the ends, including the one the pointer is over until the range is complete
    between = (date: Date) => {
      const day = iso(date),
        from = props.from,
        to = props.to ?? (from && hovered());
      if (!from || !to) return false;
      const [start, end] = from <= to ? [from, to] : [to, from];
      return day > start && day < end;
    },
    // all of the range, its ends included
    within = (date?: Date) => !!date && (selected(date) || between(date) || preview(date)),
    // rounded only where the range starts and ends, so its days read as one band
    edges = (at: number) => {
      const left = at % 7 === 0 || !within(days()[at - 1]),
        right = at % 7 === 6 || !within(days()[at + 1]);
      return left && right
        ? "rounded-md"
        : left
          ? "rounded-l-md rounded-r-none"
          : right
            ? "rounded-r-md rounded-l-none"
            : "rounded-none";
    },
    pick = (date: Date) => {
      const day = iso(date);
      // a new range from the first day; the second completes it
      if (!props.from || props.to) {
        props.setFrom(day);
        props.setTo(undefined);
        return;
      }
      if (day < props.from) {
        props.setTo(props.from);
        props.setFrom(day);
      } else props.setTo(day);
      $popover?.hidePopover();
    };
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
                has() ? "pr-9" : "pr-3",
                "bg-fl-raised dark:bg-transparent text-sm/5 text-left cursor-pointer",
                "not-disabled:hover:bg-fl-hover focus-visible:-outline-offset-1 aria-expanded:bg-fl-selected",
              ]}
            >
              <Icon>
                <CalendarDays />
              </Icon>
              <span class="grow min-w-0 truncate">{range()}</span>
              <Show when={!has()}>
                <ChevronDown aria-hidden="true" class="size-4 shrink-0 text-fl-subtle" />
              </Show>
            </button>
            <Show when={has()}>
              <Action
                label="Clear dates"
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
          setHovered();
          // a start without an end isn't a range: closing before the end is picked clears it
          if (!open && props.from && !props.to) {
            props.setFrom(undefined);
            props.setTo(undefined);
          }
          if (open) setMonth(monthStart(props.from ? parse(props.from) : new Date()));
        }}
        class={[
          surfaceClass({ overlay: true }),
          "inset-auto m-0 my-1 w-72 p-4",
          "[position-area:block-end_span-inline-end] [position-try-fallbacks:flip-block,flip-inline,flip-block_flip-inline]",
          popupMotion,
        ]}
      >
        <div onPointerLeave={() => setHovered()}>
          <Calendar month={month()} setMonth={setMonth}>
            {(date, at) => (
              <button
                type="button"
                aria-label={fullDate.format(date)}
                aria-pressed={selected(date) ? "true" : "false"}
                aria-current={iso(date) === today ? "date" : undefined}
                onPointerEnter={() => setHovered(iso(date))}
                onFocus={() => setHovered(iso(date))}
                onClick={() => pick(date)}
                class={[
                  "flex items-center justify-center aspect-square text-sm tabular-nums cursor-pointer",
                  "focus-visible:-outline-offset-2",
                  selected(date) || preview(date)
                    ? ["bg-fl-accent text-fl-on font-medium", edges(at)]
                    : between(date)
                      ? ["bg-fl-tint hover:bg-fl-tint-hover", edges(at)]
                      : [
                          "rounded-md hover:bg-fl-hover",
                          iso(date) === today && "ring-1 ring-fl-accent",
                        ],
                ]}
              >
                {date.getDate()}
              </button>
            )}
          </Calendar>
        </div>
      </div>
    </>
  );
}
