import { createSignal, For, Show } from "solid-js";

import { at, dates, dayOf, parse, timeOf } from "../calendar";
import { useLocale } from "../locale";
import type { Class } from "../types";
import Calendar from "./Calendar";
import DatePopup from "./DatePopup";
import { type FieldProps } from "./Field";
import Stack from "./Stack";
import TimeInput from "./TimeInput";

// a field that opens a Calendar to choose a range: the first day, then the last, and with time,
// a time on each
export default function DateRangeInput(
  props: FieldProps & {
    /**
     * The first day, as YYYY-MM-DD, or its day and time, as YYYY-MM-DDTHH:MM, once a time's chosen
     * with `time`.
     */
    from?: string;
    /**
     * The last day, as YYYY-MM-DD, or its day and time, as YYYY-MM-DDTHH:MM, once a time's chosen
     * with `time`.
     */
    to?: string;
    /** Called with the day picked, or undefined when cleared. */
    setFrom: (from: string | undefined) => void;
    /** Called with the day picked, or undefined when cleared. */
    setTo: (to: string | undefined) => void;
    /**
     * A start and an end TimeInput under the Calendar, to choose a time on each day too; left
     * empty, an end is all of its day, and its value is the day alone. On one day, it's all day
     * until both times are set, and the end can't be before the start.
     * @default false
     */
    time?: boolean;
    /** The first day that can be picked, as YYYY-MM-DD; days before it are disabled. */
    min?: string;
    /** The last day that can be picked, as YYYY-MM-DD; days after it are disabled. */
    max?: string;
    /** For position. */
    class?: Class;
  },
) {
  const words = useLocale();
  // counts openings, so each draws a new Calendar, at the range's month
  const [opened, setOpened] = createSignal(0),
    has = () => !!(props.from || props.to),
    clear = () => {
      props.setFrom(undefined);
      props.setTo(undefined);
    },
    range = () => {
      const { from, to } = props,
        format = dates(words.lang),
        write = (value: string) =>
          (timeOf(value) ? format.dateTime : format.label).format(parse(value));
      if (!from || !to) return from || to ? write((from ?? to)!) : words.anyDate;
      if (from === to) return write(from);
      // one day's times share its date
      if (timeOf(from) && timeOf(to)) return format.dateTime.formatRange(parse(from), parse(to));
      return `${write(from)} – ${write(to)}`;
    },
    oneDay = () => !!props.from && dayOf(props.from) === dayOf(props.to),
    // on one day, a time's kept only with the other, so it's all day until both are set; till
    // then, the one typed is held here
    [held, setHeld] = createSignal<[string?, string?]>([]),
    start = () => timeOf(props.from) ?? (oneDay() ? held()[0] : undefined),
    end = () => timeOf(props.to) ?? (oneDay() ? held()[1] : undefined),
    // the end's day is given as the Calendar sets it, before it's read back
    setTimes = (from: string | undefined, to: string | undefined, toDay = dayOf(props.to)) => {
      const fromDay = dayOf(props.from),
        kept = fromDay !== toDay || !!(from && to);
      setHeld(kept ? [] : [from, to]);
      props.setFrom(at(fromDay, kept ? from : undefined));
      props.setTo(at(toDay, kept ? to : undefined));
    };
  let $popover: HTMLElement | undefined;
  return (
    <DatePopup
      {...props}
      text={range()}
      clearLabel={words.clearDates}
      onClear={has() ? clear : undefined}
      onToggle={(open) => {
        // a start without an end isn't a range: closing before the end is picked clears it
        if (!open && props.from && !props.to) clear();
        if (open) {
          setHeld([]);
          setOpened((n) => n + 1);
        }
      }}
      popover={(el) => ($popover = el)}
    >
      {/* drawn anew each opening, so nothing half typed is kept */}
      <For each={[opened()]}>
        {() => (
          <>
            <Calendar
              from={dayOf(props.from)}
              min={props.min}
              max={props.max}
              to={dayOf(props.to)}
              // each end keeps its time as its day changes
              setFrom={(from) => props.setFrom(at(from, timeOf(props.from)))}
              setTo={(to) => {
                // ending on its first day, its times are kept only if both are set
                if (to && to === dayOf(props.from))
                  setTimes(timeOf(props.from), timeOf(props.to), to);
                else props.setTo(at(to, timeOf(props.to)));
                // the second day completes it, unless its times are still to choose
                if (to && !props.time) $popover?.hidePopover();
              }}
              class="w-full"
            />
            <Show when={props.time}>
              <Stack class="mt-6">
                <TimeInput
                  label={words.startTime}
                  placeholder={words.allDay}
                  value={start()}
                  setValue={(time) => setTimes(time, end())}
                  // on one day, its end can't be before its start
                  max={oneDay() ? end() : undefined}
                  disabled={!props.from}
                />
                <TimeInput
                  label={words.endTime}
                  placeholder={words.allDay}
                  value={end()}
                  setValue={(time) => setTimes(start(), time)}
                  min={oneDay() ? start() : undefined}
                  disabled={!props.to}
                />
              </Stack>
            </Show>
          </>
        )}
      </For>
    </DatePopup>
  );
}
