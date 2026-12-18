import { AltArrowDownIcon } from "@solar-icons/solid-v2/linear/alt-arrow-down";
import { AltArrowLeftIcon } from "@solar-icons/solid-v2/linear/alt-arrow-left";
import { AltArrowRightIcon } from "@solar-icons/solid-v2/linear/alt-arrow-right";
import { createMemo, createSignal, createUniqueId, For, untrack } from "solid-js";

import { dates, iso, monthStart, parse, today } from "../calendar";
import { useLocale } from "../locale";
import { buttonClass, neutralFill } from "../styles";
import type { Class } from "../types";
import Button from "./Button";
import Icon from "./Icon";
import Select from "./Select";
import Stack from "./Stack";

// a month's days, to pick one, or a range with setFrom and setTo; one Tab stop, moved through
// with the keys the ARIA grid pattern uses
export default function Calendar(props: {
  /** What's being picked, for screen readers. */
  label?: string;
  /** The day picked, as YYYY-MM-DD. */
  value?: string;
  /** Called with the day pressed. */
  setValue?: (value: string) => void;
  /** The range's first day, as YYYY-MM-DD. */
  from?: string;
  /** The range's last day, as YYYY-MM-DD. */
  to?: string;
  /** Given, it picks a range: called with the first day pressed. */
  setFrom?: (from: string | undefined) => void;
  /** Called with the second day pressed, or undefined as a new range starts. */
  setTo?: (to: string | undefined) => void;
  /** The first day that can be picked, as YYYY-MM-DD; days before it are disabled. */
  min?: string;
  /** The last day that can be picked, as YYYY-MM-DD; days after it are disabled. */
  max?: string;
  /** For size and position; it's 256px wide. */
  class?: Class;
}) {
  const words = useLocale(),
    format = createMemo(() => dates(words.lang));
  const uid = createUniqueId(),
    ranged = () => !!props.setFrom,
    // the month it opens on; once, so picking a day doesn't page away from the month shown
    start = untrack(() => props.from ?? props.value),
    [month, setMonth] = createSignal(monthStart(start ? parse(start) : new Date())),
    [hovered, setHovered] = createSignal<string>(),
    // the day the keys last moved to, which Tab reaches while it's in view
    [focused, setFocused] = createSignal<string>(),
    days = createMemo(() => format().monthDays(month())),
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
        column = (date.getDay() - format().weekStart + 7) % 7,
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
              value={String(month().getMonth())}
              setValue={(at) => show(month().getFullYear(), Number(at))}
              options={format().months.map((name, at) => {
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
            />
            <Select
              label={words.year}
              hideLabel
              value={String(month().getFullYear())}
              setValue={(year) => show(Number(year), month().getMonth())}
              options={years().map((year) => ({ value: year, label: year }))}
              trigger={(chosen) => pickerTrigger(chosen?.label)}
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
                <AltArrowLeftIcon />
              </Icon>
            </Button>
            <Button
              size="small"
              label={words.nextMonth}
              disabled={!!last() && month() >= last()!}
              onClick={() => shift(1)}
            >
              <Icon>
                <AltArrowRightIcon />
              </Icon>
            </Button>
          </div>
        </div>
        <Stack gap="default">
          {/* the month and year in view, read out as they change */}
          <div aria-live="polite" class="sr-only">
            {format().monthYear.format(month())}
          </div>
          <div class="grid grid-cols-7 text-xs text-fl-muted text-center" aria-hidden="true">
            <For each={format().weekdays}>{(name) => <span>{name.short}</span>}</For>
          </div>
          {/* rows of a week, laid out by the grid around them */}
          <div
            role="grid"
            aria-label={format().monthYear.format(month())}
            class="grid grid-cols-7 gap-y-1"
          >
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
        aria-label={format().fullDate.format(date)}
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
          "disabled:cursor-default disabled:opacity-50 disabled:pointer-events-none",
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

// a month or year picker's button, drawn as a small ghost Button, with a small chevron
const pickerTrigger = (label?: string) => (
  <span class={[buttonClass("ghost", false, "small"), "tabular-nums group-hover:bg-fl-hover"]}>
    <span>{label}</span>
    <AltArrowDownIcon aria-hidden="true" class="size-3.5 shrink-0 text-fl-subtle" />
  </span>
);
