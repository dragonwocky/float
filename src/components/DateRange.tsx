import { createMemo, createSignal } from "solid-js";

import { fullDate, iso, label, monthDays, monthStart, parse, today } from "../calendar";
import type { Class } from "../types";
import Calendar from "./Calendar";
import DatePopup from "./DatePopup";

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
  const [month, setMonth] = createSignal(monthStart(props.from ? parse(props.from) : new Date())),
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
  let $popover: HTMLDivElement | undefined;
  return (
    <>
      <DatePopup
        label={props.label}
        hideLabel={props.hideLabel}
        class={props.class}
        text={range()}
        clearLabel="Clear dates"
        onClear={has() ? clear : undefined}
        onToggle={(open) => {
          setHovered();
          // a start without an end isn't a range: closing before the end is picked clears it
          if (!open && props.from && !props.to) clear();
          if (open) setMonth(monthStart(props.from ? parse(props.from) : new Date()));
        }}
        popover={(el) => ($popover = el)}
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
      </DatePopup>
    </>
  );
}
