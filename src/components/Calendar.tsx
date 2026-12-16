import ChevronDown from "@lucide/solid/icons/chevron-down";
import ChevronLeft from "@lucide/solid/icons/chevron-left";
import ChevronRight from "@lucide/solid/icons/chevron-right";
import { createMemo, createSignal, createUniqueId, For } from "solid-js";

import {
  fullDate,
  iso,
  monthDays,
  months,
  monthStart,
  monthYear,
  parse,
  today,
  weekdays,
  weekStart,
} from "../calendar";
import { useLocale } from "../locale";
import { neutralFill } from "../styles";
import type { Class } from "../types";
import Button from "./Button";
import Icon from "./Icon";
import Select from "./Select";
import Stack from "./Stack";

// a month's days, to pick one from, or a range, by setFrom and setTo: the first day pressed, then
// the last. its days are a grid with one stop for Tab, moved through with the arrow keys, Page Up
// and Down for months, with Shift for years, and Home and End for the week's ends
export default function Calendar(props: {
  label?: string;
  value?: string;
  setValue?: (value: string) => void;
  from?: string;
  to?: string;
  setFrom?: (from: string | undefined) => void;
  setTo?: (to: string | undefined) => void;
  // the first and last days that can be picked, as YYYY-MM-DD; those outside are disabled
  min?: string;
  max?: string;
  class?: Class;
}) {
  const words = useLocale();
  const uid = createUniqueId(),
    ranged = () => !!props.setFrom,
    start = props.from ?? props.value,
    [month, setMonth] = createSignal(monthStart(start ? parse(start) : new Date())),
    [hovered, setHovered] = createSignal<string>(),
    // the day the keys last moved to, which Tab reaches while it's in view
    [focused, setFocused] = createSignal<string>(),
    days = createMemo(() => monthDays(month())),
    // the first and last months with a day that can be picked
    first = () => (props.min ? monthStart(parse(props.min)) : undefined),
    last = () => (props.max ? monthStart(parse(props.max)) : undefined),
    // a month, kept within them
    show = (year: number, at: number) => {
      const to = new Date(year, at, 1),
        low = first(),
        high = last();
      setMonth(low && to < low ? low : high && to > high ? high : to);
    },
    shift = (by: number) => show(month().getFullYear(), month().getMonth() + by),
    outside = (date: Date) =>
      (!!props.min && iso(date) < props.min) || (!!props.max && iso(date) > props.max),
    // a hundred years either side of this one, unless min or max say otherwise
    years = createMemo(() => {
      const now = new Date().getFullYear(),
        from = first()?.getFullYear() ?? Math.min(now - 100, month().getFullYear()),
        to = last()?.getFullYear() ?? Math.max(now + 100, month().getFullYear());
      return Array.from({ length: to - from + 1 }, (_, i) => String(from + i));
    }),
    selected = (date: Date) =>
      ranged() ? iso(date) === props.from || iso(date) === props.to : iso(date) === props.value,
    // the end the pointer would pick, before it's pressed
    preview = (date: Date) => ranged() && !!props.from && !props.to && iso(date) === hovered(),
    // between the ends, including the one the pointer is over until the range is complete
    between = (date: Date) => {
      const day = iso(date),
        from = props.from,
        to = props.to ?? (from && hovered());
      if (!ranged() || !from || !to) return false;
      const [first, last] = from <= to ? [from, to] : [to, from];
      return day > first && day < last;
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
    // the one day Tab reaches: the last focused, else the chosen, else today, else the first that
    // can be picked, of those in view
    stop = createMemo(() => {
      const shown = days().filter((date): date is Date => !!date && !outside(date)),
        has = (day?: string) => !!day && shown.some((date) => iso(date) === day);
      return [focused(), props.value, props.from, today()].find(has) ?? (shown[0] && iso(shown[0]));
    }),
    // moves focus to a day, in another month if need be, unless it can't be picked
    move = (date: Date) => {
      if (outside(date)) return;
      if (monthStart(date).getTime() !== month().getTime()) setMonth(monthStart(date));
      setFocused(iso(date));
      // once it's drawn, as another month's days aren't yet
      requestAnimationFrame(() => document.getElementById(`${uid}-${iso(date)}`)?.focus());
    },
    onKeyDown = (event: KeyboardEvent, date: Date) => {
      const [y, m, d] = [date.getFullYear(), date.getMonth(), date.getDate()],
        // a month or year on, on the same day, or the last of a shorter month
        later = (by: number) =>
          new Date(y, m + by, Math.min(d, new Date(y, m + by + 1, 0).getDate())),
        column = (date.getDay() - weekStart + 7) % 7,
        to = {
          ArrowLeft: new Date(y, m, d - 1),
          ArrowRight: new Date(y, m, d + 1),
          ArrowUp: new Date(y, m, d - 7),
          ArrowDown: new Date(y, m, d + 7),
          Home: new Date(y, m, d - column),
          End: new Date(y, m, d + 6 - column),
          PageUp: later(event.shiftKey ? -12 : -1),
          PageDown: later(event.shiftKey ? 12 : 1),
        }[event.key];
      if (!to) return;
      event.preventDefault();
      move(to);
    },
    pick = (date: Date) => {
      const day = iso(date);
      if (!ranged()) return props.setValue?.(day);
      // a new range from the first day; the second completes it
      if (!props.from || props.to) {
        props.setFrom!(day);
        props.setTo?.(undefined);
      } else if (day < props.from) {
        props.setFrom!(day);
        props.setTo?.(props.from);
      } else props.setTo?.(day);
    };
  return (
    <div
      role="group"
      aria-label={props.label}
      onPointerLeave={() => setHovered()}
      class={["w-64 max-w-full", props.class]}
    >
      <Stack gap="group">
        {/* one row, as narrow as a calendar is: the pickers and arrows pulled to its edges */}
        <div class="flex items-center justify-between">
          {/* the month and year, each chosen from a list */}
          {/* pulled out by its buttons' padding, so the month lines up with the days below */}
          <div class="flex items-center -ml-2">
            <Select
              label={words.month}
              hideLabel
              searchable={false}
              value={String(month().getMonth())}
              setValue={(at) => show(month().getFullYear(), Number(at))}
              options={months.map((name, at) => {
                const start = new Date(month().getFullYear(), at, 1),
                  low = first(),
                  high = last();
                return {
                  value: String(at),
                  label: name,
                  disabled: (!!low && start < low) || (!!high && start > high),
                };
              })}
              trigger={(chosen) => pickerTrigger(chosen?.label)}
              triggerClass={pickerTriggerClass}
            />
            <Select
              label={words.year}
              hideLabel
              value={String(month().getFullYear())}
              setValue={(year) => show(Number(year), month().getMonth())}
              options={years().map((year) => ({ value: year, label: year }))}
              trigger={(chosen) => pickerTrigger(chosen?.label)}
              triggerClass={pickerTriggerClass}
            />
          </div>
          <div class="flex items-center -mr-1.5">
            <Button
              size="small"
              label={words.previousMonth}
              disabled={!!first() && month() <= first()!}
              onClick={() => shift(-1)}
            >
              <Icon>
                <ChevronLeft />
              </Icon>
            </Button>
            <Button
              size="small"
              label={words.nextMonth}
              disabled={!!last() && month() >= last()!}
              onClick={() => shift(1)}
            >
              <Icon>
                <ChevronRight />
              </Icon>
            </Button>
          </div>
        </div>
        <Stack gap="default">
          {/* the month and year in view, read out as they change */}
          <div aria-live="polite" class="sr-only">
            {monthYear.format(month())}
          </div>
          <div class="grid grid-cols-7 text-xs text-fl-muted text-center" aria-hidden="true">
            <For each={weekdays}>{(name) => <span>{name.short}</span>}</For>
          </div>
          {/* rows of a week, laid out by the grid around them */}
          <div role="grid" aria-label={monthYear.format(month())} class="grid grid-cols-7 gap-y-1">
            <For each={Array.from({ length: Math.ceil(days().length / 7) }, (_, row) => row)}>
              {(row) => (
                <div role="row" class="contents">
                  <For each={days().slice(row * 7, row * 7 + 7)}>
                    {(date, col) => (
                      <div role="gridcell" class="contents">
                        {date ? day(date, row * 7 + col()) : <span />}
                      </div>
                    )}
                  </For>
                </div>
              )}
            </For>
          </div>
        </Stack>
      </Stack>
    </div>
  );

  function day(date: Date, at: number) {
    return (
      <button
        type="button"
        id={`${uid}-${iso(date)}`}
        aria-label={fullDate.format(date)}
        aria-pressed={selected(date) ? "true" : "false"}
        aria-current={iso(date) === today() ? "date" : undefined}
        tabindex={iso(date) === stop() ? 0 : -1}
        onPointerEnter={() => setHovered(iso(date))}
        onFocus={() => {
          setHovered(iso(date));
          setFocused(iso(date));
        }}
        onKeyDown={(event) => onKeyDown(event, date)}
        disabled={outside(date)}
        onClick={() => pick(date)}
        class={[
          "flex items-center justify-center aspect-square text-sm tabular-nums cursor-pointer",
          "focus-visible:-outline-offset-2",
          // faded, as a disabled control is, and inert
          "disabled:cursor-default disabled:opacity-40 disabled:pointer-events-none",
          selected(date) || preview(date)
            ? ["bg-fl-accent text-fl-on-accent font-medium", edges(at)]
            : between(date)
              ? ["bg-fl-tint text-fl-on-tint hover:bg-fl-tint-hover", edges(at)]
              : // today is filled as a secondary Button
                ["rounded-md", iso(date) === today() ? neutralFill : "hover:bg-fl-hover"],
        ]}
      >
        {date.getDate()}
      </button>
    );
  }
}

// a month or year picker's button: its text in the header's weight, with a small chevron
const pickerTrigger = (label?: string) => (
    <>
      <span>{label}</span>
      <ChevronDown aria-hidden="true" class="size-3.5 shrink-0 text-fl-subtle" />
    </>
  ),
  pickerTriggerClass =
    "flex items-center gap-1 h-7 px-2 rounded-md text-sm font-medium tabular-nums cursor-pointer not-disabled:hover:bg-fl-hover";
